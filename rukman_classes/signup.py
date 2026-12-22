"""Student sign-up for Rukman Classes.

A student signs up from the login page (#signup) with:
  full name, NIC, username (mobile number or email), mobile number,
  WhatsApp number (optional), address, photo (optional), password.

The User is created disabled with the LMS Student role, and a Student Profile
holds the details. A Moderator approves the profile, which enables the User.
Students sign in with their username, their mobile number, or their email.
"""

import re

import frappe
from frappe import _
from frappe.rate_limiter import rate_limit
from frappe.utils import now_datetime, validate_email_address

STUDENT_ROLE = "LMS Student"
REVIEWER_ROLES = ("Moderator", "System Manager")
# Students without email get a placeholder address on a reserved domain that never
# receives mail (example.com, RFC 2606). Frappe refuses the .invalid TLD for users.
PLACEHOLDER_EMAIL_DOMAIN = "no-email.example.com"
MIN_PASSWORD_LENGTH = 8
MAX_PHOTO_BYTES = 2 * 1024 * 1024
PHOTO_TYPES = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp"}


# Normalising and checking input ------------------------------------------------


def normalize_phone(value: str | None) -> str | None:
	"""Sri Lankan phone number as 0XXXXXXXXX, or None when it is not one."""
	digits = re.sub(r"[\s\-()]", "", value or "")
	if digits.startswith("+94"):
		digits = "0" + digits[3:]
	elif digits.startswith("94") and len(digits) == 11:
		digits = "0" + digits[2:]
	return digits if re.fullmatch(r"0[1-9]\d{8}", digits) else None


def normalize_nic(value: str | None) -> str | None:
	"""Old (9 digits + V/X) or new (12 digits) NIC, upper-cased, or None."""
	nic = re.sub(r"\s", "", value or "").upper()
	return nic if re.fullmatch(r"\d{9}[VX]|\d{12}", nic) else None


def is_email(value: str) -> bool:
	return bool(value and "@" in value and validate_email_address(value, throw=False))


def login_taken(value: str) -> bool:
	"""True when any user already signs in with this value."""
	return bool(
		frappe.db.exists("User", value)
		or frappe.db.exists("User", {"email": value})
		or frappe.db.exists("User", {"username": value})
		or frappe.db.exists("User", {"mobile_no": value})
	)


def is_reviewer() -> bool:
	return bool(set(REVIEWER_ROLES) & set(frappe.get_roles()))


# Sign up ----------------------------------------------------------------------


@frappe.whitelist(allow_guest=True, methods=["POST"])
@rate_limit(limit=10, seconds=60 * 60)
def sign_up(
	full_name: str,
	nic: str,
	username: str,
	mobile_no: str,
	address: str,
	password: str,
	confirm_password: str,
	whatsapp_no: str | None = None,
):
	if frappe.session.user != "Guest":
		frappe.throw(_("You are already signed in."))
	if frappe.db.get_single_value("Website Settings", "disable_signup"):
		frappe.throw(_("Sign up is disabled."), frappe.PermissionError)

	errors = {}

	full_name = " ".join((full_name or "").split())
	if len(full_name) < 3:
		errors["full_name"] = "සම්පූර්ණ නම ඇතුළත් කරන්න."

	nic_clean = normalize_nic(nic)
	if not nic_clean:
		errors["nic"] = "වලංගු ජා.හැ.අංකයක් දෙන්න (උදා: 199012345678 හෝ 901234567V)."
	elif frappe.db.exists("Student Profile", {"nic": nic_clean}):
		errors["nic"] = "මෙම ජා.හැ.අංකයෙන් දැනටමත් ලියාපදිංචි වී ඇත."

	username = (username or "").strip()
	email = None
	if is_email(username):
		username = email = username.lower()
	else:
		username = normalize_phone(username)
	if not username:
		errors["username"] = "පරිශීලක නාමය ලෙස ජංගම අංකයක් හෝ ඊමේල් ලිපිනයක් දෙන්න."
	elif login_taken(username):
		errors["username"] = "මෙම පරිශීලක නාමය දැනටමත් භාවිතයේ ඇත."

	mobile = normalize_phone(mobile_no)
	if not mobile:
		errors["mobile_no"] = "වලංගු දුරකථන අංකයක් දෙන්න (උදා: 0771234567)."
	elif mobile != username and login_taken(mobile):
		errors["mobile_no"] = "මෙම දුරකථන අංකයෙන් දැනටමත් ලියාපදිංචි වී ඇත."

	whatsapp = None
	if (whatsapp_no or "").strip():
		whatsapp = normalize_phone(whatsapp_no)
		if not whatsapp:
			errors["whatsapp_no"] = "වලංගු WhatsApp අංකයක් දෙන්න."

	address = (address or "").strip()
	if len(address) < 5:
		errors["address"] = "ලිපිනය ඇතුළත් කරන්න."

	if len(password or "") < MIN_PASSWORD_LENGTH:
		errors["password"] = f"මුරපදයට අවම වශයෙන් අකුරු {MIN_PASSWORD_LENGTH}ක් තිබිය යුතුය."
	elif password != confirm_password:
		errors["confirm_password"] = "මුරපද දෙක සමාන නොවේ."

	photo = frappe.request.files.get("photo") if frappe.request and frappe.request.files else None
	photo_content = None
	if photo and photo.filename:
		photo_content = photo.stream.read()
		if photo.mimetype not in PHOTO_TYPES:
			errors["photo"] = "JPG, PNG හෝ WEBP ඡායාරූපයක් තෝරන්න."
		elif len(photo_content) > MAX_PHOTO_BYTES:
			errors["photo"] = "ඡායාරූපය 2MB ට වඩා කුඩා විය යුතුය."

	if errors:
		return {"ok": False, "errors": errors}

	user = frappe.get_doc(
		{
			"doctype": "User",
			"email": email or f"{mobile}@{PLACEHOLDER_EMAIL_DOMAIN}",
			"first_name": full_name,
			"username": username,
			"mobile_no": mobile,
			"enabled": 0,
			"user_type": "Website User",
			"send_welcome_email": 0,
			"new_password": password,
			"roles": [{"role": STUDENT_ROLE}],
		}
	)
	user.flags.ignore_permissions = True
	user.flags.ignore_password_policy = True
	user.flags.no_welcome_mail = True
	user.insert()

	profile = frappe.get_doc(
		{
			"doctype": "Student Profile",
			"user": user.name,
			"status": "Pending Approval",
			"full_name": full_name,
			"nic": nic_clean,
			"username": username,
			"email": email,
			"mobile_no": mobile,
			"whatsapp_no": whatsapp,
			"address": address,
		}
	)
	profile.insert(ignore_permissions=True)
	profile.db_set("owner", user.name, update_modified=False)

	if photo_content:
		file = frappe.get_doc(
			{
				"doctype": "File",
				"file_name": f"student-{profile.name}.{PHOTO_TYPES[photo.mimetype]}",
				"content": photo_content,
				"attached_to_doctype": "Student Profile",
				"attached_to_name": profile.name,
				"attached_to_field": "photo",
				# Shown as the student's avatar across the LMS, like any profile photo.
				"is_private": 0,
			}
		)
		file.flags.ignore_permissions = True
		file.insert()
		profile.db_set("photo", file.file_url, update_modified=False)
		frappe.db.set_value("User", user.name, "user_image", file.file_url, update_modified=False)

	notify_reviewers(profile)
	return {"ok": True}


def notify_reviewers(profile):
	reviewers = frappe.get_all(
		"Has Role",
		filters={"role": "Moderator", "parenttype": "User"},
		pluck="parent",
		distinct=True,
	)
	reviewers = [
		u for u in reviewers if u != "Administrator" and frappe.db.get_value("User", u, "enabled")
	]
	for reviewer in reviewers:
		frappe.get_doc(
			{
				"doctype": "Notification Log",
				"for_user": reviewer,
				"type": "Alert",
				"document_type": "Student Profile",
				"document_name": profile.name,
				"subject": f"නව ලියාපදිංචිය අනුමැතිය සඳහා: {profile.full_name} ({profile.mobile_no})",
				"link": "/student-approvals",
			}
		).insert(ignore_permissions=True)


# Review -------------------------------------------------------------------------


def _review(profile_name: str):
	if not is_reviewer():
		frappe.throw(_("Not permitted"), frappe.PermissionError)
	return frappe.get_doc("Student Profile", profile_name)


@frappe.whitelist(methods=["POST"])
def approve(profile: str):
	doc = _review(profile)
	user = frappe.get_doc("User", doc.user)
	user.enabled = 1
	if STUDENT_ROLE not in [r.role for r in user.roles]:
		user.append("roles", {"role": STUDENT_ROLE})
	user.flags.ignore_permissions = True
	user.save()

	doc.status = "Approved"
	doc.rejection_reason = None
	doc.approved_by = frappe.session.user
	doc.approved_on = now_datetime()
	doc.save(ignore_permissions=True)
	return doc.status


@frappe.whitelist(methods=["POST"])
def reject(profile: str, reason: str | None = None):
	doc = _review(profile)
	frappe.db.set_value("User", doc.user, "enabled", 0)

	doc.status = "Rejected"
	doc.rejection_reason = (reason or "").strip() or None
	doc.approved_by = frappe.session.user
	doc.approved_on = now_datetime()
	doc.save(ignore_permissions=True)
	return doc.status


@frappe.whitelist(allow_guest=True)
def block_frappe_sign_up(*args, **kwargs):
	"""Replaces Frappe's email-only sign up: students use sign_up above."""
	frappe.throw(_("Please use the sign up form on the login page."), frappe.PermissionError)
