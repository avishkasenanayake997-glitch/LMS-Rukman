# /student-approvals: Moderators review student sign ups (see rukman_classes/signup.py).
import frappe
from frappe import _

from rukman_classes.i18n import current_lang, t
from rukman_classes.signup import is_reviewer

no_cache = 1

# Status -> (Sinhala, English) label.
STATUSES = {
	"Pending Approval": ("අනුමැතිය බලාපොරොත්තුවෙන්", "Pending approval"),
	"Approved": ("අනුමත කළ", "Approved"),
	"Rejected": ("ප්‍රතික්ෂේප කළ", "Rejected"),
}


def get_context(context):
	if frappe.session.user == "Guest":
		frappe.local.flags.redirect_location = "/login?redirect-to=/student-approvals"
		raise frappe.Redirect
	if not is_reviewer():
		frappe.throw(_("Not permitted"), frappe.PermissionError)

	status = frappe.form_dict.get("status") or "Pending Approval"
	if status not in STATUSES:
		status = "Pending Approval"

	context.no_breadcrumbs = True
	context.title = t("ශිෂ්‍ය ලියාපදිංචි අනුමැතිය", "Student sign-up approvals")
	context.rk_lang = current_lang()
	context.status = status
	context.statuses = {s: t(*labels) for s, labels in STATUSES.items()}
	context.counts = {
		s: frappe.db.count("Student Profile", {"status": s}) for s in STATUSES
	}
	context.profiles = frappe.get_all(
		"Student Profile",
		filters={"status": status},
		fields=[
			"name",
			"full_name",
			"nic",
			"username",
			"email",
			"mobile_no",
			"whatsapp_no",
			"address",
			"photo",
			"status",
			"rejection_reason",
			"approved_by",
			"approved_on",
			"creation",
		],
		order_by="creation desc",
		limit=200,
	)
	context.lms_path = "/" + (frappe.conf.get("lms_path") or "lms")
	context.csrf_token = frappe.sessions.get_csrf_token()
	return context
