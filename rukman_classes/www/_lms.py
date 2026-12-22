# Serves Frappe Learning's /lms app unchanged, with the Rukman Classes theme added.
# The page itself and all its logic come from the lms app; see _lms.html.
import os

from lms.www._lms import get_context as lms_get_context
from lms.www._lms import no_cache  # noqa: F401

from rukman_classes.access import is_student
from rukman_classes.i18n import current_lang

THEME = os.path.join(os.path.dirname(__file__), "..", "public", "css", "theme.css")
TWEAKS = os.path.join(os.path.dirname(__file__), "..", "public", "js", "lms_tweaks.js")


def get_context(*args):
	context = lms_get_context()
	# Changes whenever theme.css changes, so browsers fetch the new file.
	context.rk_theme_version = int(os.path.getmtime(THEME))
	context.rk_tweaks_version = int(os.path.getmtime(TWEAKS))
	# Students may not open these pages even by typing the URL (see access.py).
	context.rk_is_student = is_student()
	context.rk_lang = current_lang()
	return context
