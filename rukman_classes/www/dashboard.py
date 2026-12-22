# Serves the Vue dashboard (built from ../../frontend into public/dashboard).
import json
import os

import frappe
from frappe.sessions import get_csrf_token

no_cache = 1

MANIFEST = os.path.join(os.path.dirname(__file__), "..", "public", "dashboard", ".vite", "manifest.json")
BASE = "/assets/rukman_classes/dashboard/"


def get_context(context):
	if frappe.session.user == "Guest":
		frappe.local.flags.redirect_location = "/login?redirect-to=" + frappe.request.path
		raise frappe.Redirect

	with open(MANIFEST) as f:
		entry = json.load(f)["src/main.js"]
	context.js = BASE + entry["file"]
	context.css = [BASE + c for c in entry.get("css", [])]
	context.csrf_token = get_csrf_token()
	context.lms_path = "/lms"
	return context
