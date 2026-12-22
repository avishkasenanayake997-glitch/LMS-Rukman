import os

# Re-skins Frappe's /login page. All login logic stays in Frappe: we only reuse its context.
import frappe
from frappe.www.login import *  # noqa: F401,F403  (keeps no_cache etc.)
from frappe.www.login import get_context as frappe_login_context

from rukman_classes.i18n import current_lang


def get_context(context):
	frappe_login_context(context)
	# Where "back to home" goes. Set "landing_url" in site_config.json; defaults to the site home.
	context.landing_url = frappe.conf.get("landing_url") or "/"
	context.main_whatsapp = "0716 222 154"
	context.rk_lang = current_lang()
	# Changes whenever login.css changes, so browsers fetch the new file.
	css = os.path.join(os.path.dirname(__file__), "..", "public", "css", "login.css")
	context.rk_css_version = int(os.path.getmtime(css))
	return context
