"""Server methods for the Rukman Classes dashboard.

Everything here reads existing Frappe Learning data. Permission checks come from
Frappe and the lms app; nothing is hard-coded.
"""

import frappe
from lms.lms.api import get_user_info


def has_app_permission():
	return frappe.session.user != "Guest"


def get_role(info) -> str:
	"""One role for the dashboard: admin, instructor or student (same rules LMS uses)."""
	if info.get("is_moderator") or info.get("is_system_manager"):
		return "admin"
	if info.get("is_instructor") or info.get("is_evaluator"):
		return "instructor"
	return "student"


def unread_notifications() -> int:
	return frappe.db.count("Notification Log", {"for_user": frappe.session.user, "read": 0})


@frappe.whitelist()
def get_boot():
	info = get_user_info()
	if not info:
		frappe.throw(frappe._("Please log in"), frappe.PermissionError)
	return {
		"user": {
			"name": info.name,
			"full_name": info.full_name,
			"first_name": (info.full_name or info.name).split(" ")[0],
			"username": info.username,
			"image": info.user_image,
			"roles": info.roles,
			"is_moderator": info.is_moderator,
			"is_instructor": info.is_instructor,
			"is_evaluator": info.is_evaluator,
			"is_system_manager": info.is_system_manager,
		},
		"role": get_role(info),
		"unread": unread_notifications(),
	}


@frappe.whitelist()
def get_unread_count() -> int:
	return unread_notifications()


@frappe.whitelist()
def search(query: str):
	"""Search published courses and batches by title. Only published records are returned."""
	query = (query or "").strip()
	if len(query) < 2:
		return []
	like = f"%{query}%"
	courses = frappe.get_all(
		"LMS Course",
		filters={"published": 1, "title": ["like", like]},
		fields=["name", "title"],
		limit=5,
	)
	batches = frappe.get_all(
		"LMS Batch",
		filters={"published": 1, "title": ["like", like]},
		fields=["name", "title"],
		limit=5,
	)
	return [{"type": "course", "title": c.title, "url": f"/lms/courses/{c.name}"} for c in courses] + [
		{"type": "batch", "title": b.title, "url": f"/lms/batches/{b.name}"} for b in batches
	]
