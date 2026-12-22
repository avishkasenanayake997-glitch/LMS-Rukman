"""Student details on the LMS profile page (/lms/user/<username>).

The LMS profile page is not modified: public/js/lms_tweaks.js asks
get_student_details for the profile being viewed and draws a card under the tabs.
The details are private: only the student and reviewers (Moderator, System
Manager) get them. Anyone else gets None and sees the stock profile.
"""

import frappe
from frappe import _

from rukman_classes.signup import PLACEHOLDER_EMAIL_DOMAIN, is_reviewer, login_taken, normalize_phone


def _user_for(username: str) -> str | None:
	return frappe.db.get_value("User", {"username": username}, "name")


def _can_view(user: str) -> bool:
	return frappe.session.user == user or is_reviewer()


@frappe.whitelist()
def get_student_details(username: str):
	user = _user_for(username)
	if not user or not _can_view(user):
		return None

	profile = frappe.db.get_value(
		"Student Profile",
		{"user": user},
		[
			"name",
			"status",
			"full_name",
			"nic",
			"username",
			"email",
			"mobile_no",
			"whatsapp_no",
			"address",
			"creation",
		],
		as_dict=True,
	)
	if not profile:
		return None

	batches = frappe.db.sql(
		"""
		select b.name, b.title, b.start_date, b.end_date
		from `tabLMS Batch Enrollment` e
		join `tabLMS Batch` b on b.name = e.batch
		where e.member = %s
		order by b.start_date desc
		""",
		user,
		as_dict=True,
	)
	courses = frappe.db.count("LMS Enrollment", {"member": user, "member_type": "Student"})

	email = profile.email
	if email and email.endswith("@" + PLACEHOLDER_EMAIL_DOMAIN):
		email = None

	return {
		"id": profile.name,
		"status": profile.status,
		"full_name": profile.full_name,
		"nic": profile.nic,
		"username": profile.username,
		"email": email,
		"mobile_no": profile.mobile_no,
		"whatsapp_no": profile.whatsapp_no,
		"address": profile.address,
		"member_since": profile.creation.date().isoformat(),
		"batches": [
			{"name": b.name, "title": b.title, "start_date": str(b.start_date or "")} for b in batches
		],
		"course_count": courses,
		"is_self": frappe.session.user == user,
		"is_reviewer": is_reviewer(),
	}


@frappe.whitelist(methods=["POST"])
def update_my_details(mobile_no: str, address: str, whatsapp_no: str | None = None):
	"""A student may change their own contact details. Name and NIC go through an admin."""
	user = frappe.session.user
	name = frappe.db.get_value("Student Profile", {"user": user}, "name")
	if user == "Guest" or not name:
		frappe.throw(_("Not permitted"), frappe.PermissionError)

	errors = {}
	mobile = normalize_phone(mobile_no)
	current_mobile = frappe.db.get_value("User", user, "mobile_no")
	if not mobile:
		errors["mobile_no"] = "වලංගු දුරකථන අංකයක් දෙන්න (උදා: 0771234567)."
	elif mobile != current_mobile and login_taken(mobile):
		errors["mobile_no"] = "මෙම දුරකථන අංකය වෙනත් ගිණුමක භාවිතයේ ඇත."

	whatsapp = None
	if (whatsapp_no or "").strip():
		whatsapp = normalize_phone(whatsapp_no)
		if not whatsapp:
			errors["whatsapp_no"] = "වලංගු WhatsApp අංකයක් දෙන්න."

	address = (address or "").strip()
	if len(address) < 5:
		errors["address"] = "ලිපිනය ඇතුළත් කරන්න."

	if errors:
		return {"ok": False, "errors": errors}

	profile = frappe.get_doc("Student Profile", name)
	profile.update({"mobile_no": mobile, "whatsapp_no": whatsapp, "address": address})
	profile.save(ignore_permissions=True)
	if mobile != current_mobile:
		# The mobile number is also a way to sign in.
		frappe.db.set_value("User", user, "mobile_no", mobile)
	return {"ok": True}
