# Serves Frappe Learning's /lms app unchanged, with the Rukman Classes theme added.
# The page itself and all its logic come from the lms app; see _lms.html.
import os

from lms.www._lms import get_context as lms_get_context
from lms.www._lms import no_cache  # noqa: F401

THEME = os.path.join(os.path.dirname(__file__), "..", "public", "css", "theme.css")


def get_context(*args):
	context = lms_get_context()
	# Changes whenever theme.css changes, so browsers fetch the new file.
	context.rk_theme_version = int(os.path.getmtime(THEME))
	return context
