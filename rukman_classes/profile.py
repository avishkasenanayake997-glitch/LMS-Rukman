"""Member details on the LMS profile page (/lms/user/<username>).

The LMS profile page is not modified: public/js/lms_tweaks.js asks
get_member_details for the profile being viewed and draws a card under the tabs.

- Students (Student Profile): only the student and admins see the card.
- Staff (Staff Profile: admins and lecturers): the person and admins see
  everything; other signed-in users see the public part (designation, WhatsApp,
  email, classes) when the profile allows it. NIC, mobile and address stay private.
"""

import frappe
from frappe import _

from rukman_classes.signup import (
	PLACEHOLDER_EMAIL_DOMAIN,
	REVIEWER_ROLES,
	is_reviewer,
	login_taken,
	normalize_phone,
)

STAFF_ROLES = ("Moderator", "Course Creator", "Batch Evaluator", "System Manager")


def _user_for(username: str) -> str | None:
	return frappe.db.get_value("User", {"username": username}, "name")


def _real_email(email: str | None) -> str | None:
	if email and email.endswith("@" + PLACEHOLDER_EMAIL_DOMAIN):
		return None
	return email


def _batches_as_student(user: str):
	return frappe.db.sql(
		"""
		select b.name, b.title, b.start_date
		from `tabLMS Batch Enrollment` e
		join `tabLMS Batch` b on b.name = e.batch
		where e.member = %s
		order by b.start_date desc
		""",
		user,
		as_dict=True,
	)


def _taught(user: str):
	batches = frappe.db.sql(
		"""
		select b.name, b.title, b.start_date
		from `tabCourse Instructor` i
		join `tabLMS Batch` b on b.name = i.parent
		where i.parenttype = 'LMS Batch' and i.instructor = %s and b.published = 1
		order by b.start_date
		""",
		user,
		as_dict=True,
	)
	courses = frappe.db.sql(
		"""
		select count(*)
		from `tabCourse Instructor` i
		join `tabLMS Course` c on c.name = i.parent
		where i.parenttype = 'LMS Course' and i.instructor = %s and c.published = 1
		""",
		user,
	)[0][0]
	students = 0
	if batches:
		students = frappe.db.count(
			"LMS Batch Enrollment", {"batch": ("in", [b.name for b in batches])}
		)
	return batches, courses, students


def _batch_rows(batches):
	return [{"name": b.name, "title": b.title, "start_date": str(b.start_date or "")} for b in batches]


def _role_label(user: str) -> str:
	roles = set(frappe.get_roles(user))
	if user == "Administrator" or roles & set(REVIEWER_ROLES):
		return "පරිපාලක"
	if "Course Creator" in roles:
		return "කථිකාචාර්ය"
	return "ඇගයීම්කරු"


@frappe.whitelist()
def get_member_details(username: str):
	user = _user_for(username)
	if not user:
		return None
	is_self = frappe.session.user == user
	reviewer = is_reviewer()

	student = frappe.db.get_value(
		"Student Profile",
		{"user": user},
		["name", "status", "full_name", "nic", "username", "email", "mobile_no", "whatsapp_no", "address", "creation"],
		as_dict=True,
	)
	if student:
		if not (is_self or reviewer):
			return None
		return {
			"kind": "student",
			"id": student.name,
			"status": student.status,
			"full_name": student.full_name,
			"nic": student.nic,
			"username": student.username,
			"email": _real_email(student.email),
			"mobile_no": student.mobile_no,
			"whatsapp_no": student.whatsapp_no,
			"address": student.address,
			"member_since": student.creation.date().isoformat(),
			"batches": _batch_rows(_batches_as_student(user)),
			"course_count": frappe.db.count("LMS Enrollment", {"member": user, "member_type": "Student"}),
			"is_self": is_self,
			"is_reviewer": reviewer,
		}

	staff = frappe.db.get_value(
		"Staff Profile",
		{"user": user},
		["name", "full_name", "designation", "show_contact_to_students", "mobile_no", "whatsapp_no", "email", "nic", "address", "creation"],
		as_dict=True,
	)
	if not staff:
		return None
	private = is_self or reviewer
	if not private and not staff.show_contact_to_students:
		return None

	batches, course_count, student_count = _taught(user)
	data = {
		"kind": "staff",
		"id": staff.name,
		"role": _role_label(user),
		"full_name": staff.full_name or frappe.db.get_value("User", user, "full_name"),
		"designation": staff.designation,
		"username": username,
		"email": staff.email,
		"whatsapp_no": staff.whatsapp_no,
		"batches": _batch_rows(batches),
		"course_count": course_count,
		"student_count": student_count,
		"member_since": staff.creation.date().isoformat(),
		"is_self": is_self,
		"is_reviewer": reviewer,
		"private": private,
	}
	if private:
		data.update({"mobile_no": staff.mobile_no, "nic": staff.nic, "address": staff.address})
		if _role_label(user) == "පරිපාලක":
			data["pending_approvals"] = frappe.db.count("Student Profile", {"status": "Pending Approval"})
			data["total_students"] = frappe.db.count("Student Profile", {"status": "Approved"})
	return data


@frappe.whitelist(methods=["POST"])
def update_my_details(
	mobile_no: str | None = None,
	address: str | None = None,
	whatsapp_no: str | None = None,
	designation: str | None = None,
):
	"""Change one's own contact details. A student's name and NIC go through an admin."""
	user = frappe.session.user
	if user == "Guest":
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	student = frappe.db.get_value("Student Profile", {"user": user}, "name")
	staff = None if student else frappe.db.get_value("Staff Profile", {"user": user}, "name")
	if not (student or staff):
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
	if student and len(address) < 5:
		errors["address"] = "ලිපිනය ඇතුළත් කරන්න."

	if errors:
		return {"ok": False, "errors": errors}

	values = {"mobile_no": mobile, "whatsapp_no": whatsapp, "address": address}
	if staff:
		values["designation"] = (designation or "").strip()[:140]
	doc = frappe.get_doc("Student Profile" if student else "Staff Profile", student or staff)
	doc.update(values)
	doc.save(ignore_permissions=True)
	if mobile != current_mobile:
		# The mobile number is also a way to sign in.
		frappe.db.set_value("User", user, "mobile_no", mobile)
	return {"ok": True}
