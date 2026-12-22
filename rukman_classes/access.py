"""Student-side access rules for the LMS, applied without touching the LMS app.

Wired in through `override_whitelisted_methods` in hooks.py:
- Certifications, Jobs and Statistics are hidden and closed for students.
- Course and batch lists show students only what they are enrolled in.

Staff (Moderator, Course Creator, Batch Evaluator, System Manager) and guests
keep the stock LMS behaviour.
"""

import frappe
from lms.lms import api as lms_api
from lms.lms import utils as lms_utils

STAFF_ROLES = {"Moderator", "Course Creator", "Batch Evaluator", "System Manager"}
HIDDEN_FOR_STUDENTS = ("certifications", "jobs", "statistics")


def is_student() -> bool:
	user = frappe.session.user
	if user in ("Guest", "Administrator"):
		return False
	return not STAFF_ROLES.intersection(frappe.get_roles(user))


# Filters a student may still narrow their own list with. The tab filters the
# LMS adds (published, live, upcoming, start_date, ...) are dropped, so every tab
# shows the same thing: everything the student is enrolled in.
STUDENT_KEEP_FILTERS = ("title", "category", "certification")


def _parse(filters):
	"""Filters arrive as a dict (JSON body) or a JSON string (query string)."""
	filters = frappe.parse_json(filters) if filters else None
	return dict(filters) if filters else None


def _enrolled_only(filters):
	filters = {k: v for k, v in (filters or {}).items() if k in STUDENT_KEEP_FILTERS}
	filters["enrolled"] = 1
	return filters


def _deny():
	frappe.throw(frappe._("Not permitted"), frappe.PermissionError)


# Sidebar ------------------------------------------------------------------


@frappe.whitelist(allow_guest=True)
def get_sidebar_settings():
	settings = lms_api.get_sidebar_settings()
	if not settings or not is_student():
		return settings
	for row in settings.get("sidebar_rows") or []:
		if row.get("name1") in HIDDEN_FOR_STUDENTS:
			row["hidden"] = 1
	for key in HIDDEN_FOR_STUDENTS:
		settings[key] = 0
	return settings


# Courses and batches: enrolled only ----------------------------------------


@frappe.whitelist(allow_guest=True)
def get_courses(filters=None, start=0, limit_page_length=None):
	filters = _parse(filters)
	if is_student():
		filters = _enrolled_only(filters)
	return lms_utils.get_courses(filters=filters, start=start, limit_page_length=limit_page_length)


@frappe.whitelist(allow_guest=True)
def get_course_count(filters=None):
	filters = _parse(filters)
	if is_student():
		filters = _enrolled_only(filters)
	return lms_utils.get_course_count(filters=filters)


@frappe.whitelist(allow_guest=True)
def get_batches(filters=None, start=0, order_by="start_date", limit_page_length=None):
	filters = _parse(filters)
	if is_student():
		filters = _enrolled_only(filters)
		order_by = "start_date desc"
	return lms_utils.get_batches(
		filters=filters, start=start, order_by=order_by, limit_page_length=limit_page_length
	)


@frappe.whitelist(allow_guest=True)
def get_batch_count(filters=None):
	filters = _parse(filters)
	if is_student():
		filters = _enrolled_only(filters)
	return lms_utils.get_batch_count(filters=filters)


# Certifications, jobs, statistics: closed for students ---------------------


def _staff_only(original):
	def wrapper(*args, **kwargs):
		if is_student():
			_deny()
		return frappe.call(original, *args, **kwargs)

	wrapper.__name__ = original.__name__
	wrapper.__doc__ = original.__doc__
	return frappe.whitelist(allow_guest=True)(wrapper)


get_certified_participants = _staff_only(lms_api.get_certified_participants)
get_certification_categories = _staff_only(lms_api.get_certification_categories)
get_job_opportunities = _staff_only(lms_api.get_job_opportunities)
get_job_opportunities_count = _staff_only(lms_api.get_job_opportunities_count)
get_chart_details = _staff_only(lms_api.get_chart_details)
get_chart_data = _staff_only(lms_utils.get_chart_data)
get_course_completion_data = _staff_only(lms_utils.get_course_completion_data)
