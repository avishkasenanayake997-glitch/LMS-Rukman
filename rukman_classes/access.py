"""Student-side access rules for the LMS, applied without touching the LMS app.

Wired in through `override_whitelisted_methods` in hooks.py:
- Certifications are not used in this LMS: hidden and closed for everyone,
  and switched off on every course and batch.
- Jobs and Programming Exercises are not used either: hidden and closed for everyone.
- Statistics is hidden and closed for students.
- Course and batch lists show students only what they are enrolled in.

Staff (Moderator, Course Creator, Batch Evaluator, System Manager) and guests
keep the stock LMS behaviour.
"""

import frappe
from lms.lms import api as lms_api
from lms.lms import utils as lms_utils

from rukman_classes.i18n import t

STAFF_ROLES = {"Moderator", "Course Creator", "Batch Evaluator", "System Manager"}
HIDDEN_FOR_ALL = ("certifications", "jobs", "programming_exercises")
HIDDEN_FOR_STUDENTS = ("statistics",)
# Doctypes of features this LMS does not use: no one reads or writes them.
UNUSED_DOCTYPES = (
	"Job Opportunity",
	"LMS Job Application",
	"LMS Programming Exercise",
	"LMS Programming Exercise Submission",
)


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
	if not settings:
		return settings
	hidden = HIDDEN_FOR_ALL + (HIDDEN_FOR_STUDENTS if is_student() else ())
	for row in settings.get("sidebar_rows") or []:
		if row.get("name1") in hidden:
			row["hidden"] = 1
	for key in hidden:
		settings[key] = 0
	if _is_reviewer():
		# Admins review student sign ups on /student-approvals (signup.py). The row
		# lands in the sidebar's "More" group, like any Route row.
		settings.setdefault("sidebar_rows", []).append(
			{
				"name": "rk-student-approvals",
				"name1": "student_approvals",
				"item_type": "Route",
				"is_standard": 0,
				"hidden": 0,
				"label": t("ශිෂ්‍ය අනුමැතිය", "Student approvals"),
				"icon": "UserCheck",
				"to": "/student-approvals",
				"open_in_new_window": 0,
			}
		)
	return settings


def _is_reviewer() -> bool:
	from rukman_classes.signup import is_reviewer

	return frappe.session.user != "Guest" and is_reviewer()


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


# Certifications: closed for everyone ----------------------------------------


def _closed(original):
	def wrapper(*args, **kwargs):
		_deny()

	wrapper.__name__ = original.__name__
	wrapper.__doc__ = original.__doc__
	return frappe.whitelist(allow_guest=True)(wrapper)


get_certified_participants = _closed(lms_api.get_certified_participants)
get_certification_categories = _closed(lms_api.get_certification_categories)

# Jobs: closed for everyone.
get_job_opportunities = _closed(lms_api.get_job_opportunities)
get_job_opportunities_count = _closed(lms_api.get_job_opportunities_count)
get_job_details = _closed(lms_api.get_job_details)
send_job_application_email = _closed(lms_api.send_job_application_email)


def deny_unused(doc=None, ptype=None, user=None, debug=False):
	"""has_permission hook for UNUSED_DOCTYPES (jobs, programming exercises)."""
	return False


def deny_unused_query(user=None, doctype=None):
	"""permission_query_conditions hook for UNUSED_DOCTYPES: lists come back empty."""
	return "1=0"


def no_certification(doc, method=None):
	"""doc_events validate hook: certificates stay off on courses and batches."""
	for field in ("enable_certification", "paid_certificate", "certification"):
		if doc.meta.has_field(field):
			doc.set(field, 0)


def switch_off_certification():
	"""Turn certificates off on every existing course and batch.

	Run with: bench --site <site> execute rukman_classes.access.switch_off_certification
	"""
	frappe.db.sql("update `tabLMS Course` set enable_certification = 0, paid_certificate = 0")
	frappe.db.sql("update `tabLMS Batch` set certification = 0")
	frappe.db.commit()


# Statistics: closed for students ---------------------------------------------


def _staff_only(original):
	def wrapper(*args, **kwargs):
		if is_student():
			_deny()
		return frappe.call(original, *args, **kwargs)

	wrapper.__name__ = original.__name__
	wrapper.__doc__ = original.__doc__
	return frappe.whitelist(allow_guest=True)(wrapper)


get_chart_details = _staff_only(lms_api.get_chart_details)
get_chart_data = _staff_only(lms_utils.get_chart_data)
get_course_completion_data = _staff_only(lms_utils.get_course_completion_data)
