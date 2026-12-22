"""Sinhala / English for everything Rukman Classes adds, and the LMS UI.

One language setting drives all of it, the one Frappe already uses:
- signed in: User.language
- guest: the `preferred_language` cookie (also read by the landing page, same host)
Sinhala is the default. LMS UI strings are translated in translations/si.csv;
our own pages pick their text with `t(si, en)`.
"""

from urllib.parse import urlparse

import frappe

LANGS = ("si", "en")
DEFAULT_LANG = "si"
COOKIE = "preferred_language"


def current_lang() -> str:
	if frappe.session.user != "Guest":
		lang = frappe.get_cached_value("User", frappe.session.user, "language")
		return lang if lang in LANGS else DEFAULT_LANG
	cookie = frappe.request.cookies.get(COOKIE) if frappe.request else None
	return cookie if cookie in LANGS else DEFAULT_LANG


def t(si: str, en: str) -> str:
	"""Pick the Sinhala or English text for the current visitor."""
	return en if current_lang() == "en" else si


def jinja_t(si: str, en: str) -> str:
	return t(si, en)


def _safe_redirect(target: str | None) -> str:
	"""Same-site paths, or the landing page the site points at."""
	if not target:
		return "/lms"
	if target.startswith("/") and not target.startswith("//"):
		return target
	landing = frappe.conf.get("landing_url")
	if landing:
		a, b = urlparse(target), urlparse(landing)
		if (a.scheme, a.hostname, a.port) == (b.scheme, b.hostname, b.port):
			return target
	return "/lms"


@frappe.whitelist(allow_guest=True, methods=["GET"])
def switch_language(lang: str, redirect_to: str | None = None):
	"""Set the language and go back where the switch was clicked."""
	if lang not in LANGS:
		lang = DEFAULT_LANG
	frappe.local.cookie_manager.set_cookie(COOKIE, lang, max_age=365 * 24 * 60 * 60)
	if frappe.session.user != "Guest":
		frappe.db.set_value("User", frappe.session.user, "language", lang, update_modified=False)
		frappe.db.commit()
		frappe.clear_cache(user=frappe.session.user)
	frappe.local.response["type"] = "redirect"
	frappe.local.response["location"] = _safe_redirect(redirect_to)


def on_login(login_manager):
	"""on_session_creation: a guest's choice (cookie) carries over to their account."""
	cookie = frappe.request.cookies.get(COOKIE) if frappe.request else None
	user = login_manager.user
	if cookie in LANGS and frappe.db.get_value("User", user, "language") != cookie:
		frappe.db.set_value("User", user, "language", cookie, update_modified=False)
		frappe.clear_cache(user=user)


def setup_languages():
	"""Enable Sinhala and move LMS users (Website Users) to the default language.

	Run once when the switch is introduced: before it, nobody had chosen a language,
	so an existing "en" is Frappe's default, not a choice.
	"""
	frappe.db.set_value("Language", "si", "enabled", 1)
	frappe.db.set_value("Language", "en", "enabled", 1)
	users = frappe.get_all(
		"User",
		filters={"user_type": "Website User", "language": ("!=", DEFAULT_LANG)},
		pluck="name",
	)
	for user in users:
		frappe.db.set_value("User", user, "language", DEFAULT_LANG, update_modified=False)
	frappe.db.commit()
	frappe.clear_cache()
	print(f"Sinhala enabled; {len(users)} users set to '{DEFAULT_LANG}'.")
