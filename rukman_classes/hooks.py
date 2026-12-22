app_name = "rukman_classes"
app_title = "Rukman Classes"
app_publisher = "Rukman Classes"
app_description = "Landing and login pages for Rukman Palihapitiya exam classes"
app_email = "admin@example.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "rukman_classes",
# 		"logo": "/assets/rukman_classes/logo.png",
# 		"title": "Rukman Classes",
# 		"route": "/rukman_classes",
# 		"has_permission": "rukman_classes.api.permission.has_app_permission",
# 	}
# ]

# The dock, the rail down the left of the desk, is a document rather than a hook. Author it in
# Manage Dock on a developer-mode site and press Export to App, and it is written to
# `rukman_classes/dock/rukman_classes/rukman_classes.json` for git to carry. An app that ships none has no
# rail: its sidebar gets a switcher in the header instead.
#
# A companion app, one that extends a host app rather than standing on its own, says so with
# `mount_on` on that same record, and its entries are appended to the host's rail. Mounting keeps
# the companion off the apps screen, so it takes precedence over any add_to_apps_screen above.

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/rukman_classes/css/rukman_classes.css"
# app_include_js = "/assets/rukman_classes/js/rukman_classes.js"

# include js, css files in header of web template
# web_include_css = "/assets/rukman_classes/css/rukman_classes.css"
# web_include_js = "/assets/rukman_classes/js/rukman_classes.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "rukman_classes/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_kanban_js = {"doctype" : "public/js/doctype_kanban.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "rukman_classes/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# automatically load and sync documents of this doctype from downstream apps
# importable_doctypes = [doctype_1]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "rukman_classes.utils.jinja_methods",
# 	"filters": "rukman_classes.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "rukman_classes.install.before_install"
# after_install = "rukman_classes.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "rukman_classes.uninstall.before_uninstall"
# after_uninstall = "rukman_classes.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "rukman_classes.utils.before_app_install"
# after_app_install = "rukman_classes.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "rukman_classes.utils.before_app_uninstall"
# after_app_uninstall = "rukman_classes.utils.after_app_uninstall"

# Build
# ------------------
# To hook into the build process

# after_build = "rukman_classes.build.after_build"

# To hook into the build process of other apps
# The list of apps being built is passed as an argument

# after_app_build = "rukman_classes.build.after_app_build"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "rukman_classes.notifications.get_notification_config"

# Awesome Bar
# -----------
# Extra search results: list of dicts with label, description, route, index.
# route: ["List", "ToDo"], "/desk/docs/some/page", or "https://example.com"
# awesomebar_search = ["rukman_classes.search.awesomebar_results"]

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"rukman_classes.tasks.all"
# 	],
# 	"daily": [
# 		"rukman_classes.tasks.daily"
# 	],
# 	"hourly": [
# 		"rukman_classes.tasks.hourly"
# 	],
# 	"weekly": [
# 		"rukman_classes.tasks.weekly"
# 	],
# 	"monthly": [
# 		"rukman_classes.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "rukman_classes.install.before_tests"

# Extend DocType Class
# ------------------------------
#
# Specify custom mixins to extend the standard doctype controller.
# extend_doctype_class = {
# 	"Task": "rukman_classes.custom.task.CustomTaskMixin"
# }

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "rukman_classes.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "rukman_classes.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["rukman_classes.utils.before_request"]
# after_request = ["rukman_classes.utils.after_request"]

# Job Events
# ----------
# before_job = ["rukman_classes.utils.before_job"]
# after_job = ["rukman_classes.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"rukman_classes.auth.validate"
# ]

# on_social_login = "rukman_classes.auth.on_social_login"

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []


# ---------------------------------------------------------------------------
# Rukman Classes
# ---------------------------------------------------------------------------

# The logged-in dashboard is a Vue app at /dashboard (see www/dashboard.py and ../frontend).
website_route_rules = [
	{"from_route": "/dashboard/<path:app_path>", "to_route": "dashboard"},
]

# Lets System Settings > Default App point at the dashboard, so users land there after login.
add_to_apps_screen = [
	{
		"name": "rukman_classes",
		"logo": "/assets/rukman_classes/img/rukman-hero.webp",
		"title": "Rukman Classes",
		"route": "/dashboard",
		"has_permission": "rukman_classes.api.has_app_permission",
	}
]

# Student-side access rules (see access.py)
override_whitelisted_methods = {
	"lms.lms.api.get_sidebar_settings": "rukman_classes.access.get_sidebar_settings",
	"lms.lms.utils.get_courses": "rukman_classes.access.get_courses",
	"lms.lms.utils.get_course_count": "rukman_classes.access.get_course_count",
	"lms.lms.utils.get_batches": "rukman_classes.access.get_batches",
	"lms.lms.utils.get_batch_count": "rukman_classes.access.get_batch_count",
	"lms.lms.api.get_certified_participants": "rukman_classes.access.get_certified_participants",
	"lms.lms.api.get_certification_categories": "rukman_classes.access.get_certification_categories",
	"lms.lms.api.get_job_opportunities": "rukman_classes.access.get_job_opportunities",
	"lms.lms.api.get_job_opportunities_count": "rukman_classes.access.get_job_opportunities_count",
	"lms.lms.api.get_job_details": "rukman_classes.access.get_job_details",
	"lms.lms.api.send_job_application_email": "rukman_classes.access.send_job_application_email",
	"lms.lms.api.get_chart_details": "rukman_classes.access.get_chart_details",
	"lms.lms.utils.get_chart_data": "rukman_classes.access.get_chart_data",
	"lms.lms.utils.get_course_completion_data": "rukman_classes.access.get_course_completion_data",
}

# Certificates are not used: keep them off on every course and batch (access.py)
doc_events = {
	"LMS Course": {"validate": "rukman_classes.access.no_certification"},
	"LMS Batch": {"validate": "rukman_classes.access.no_certification"},
}

# Student sign up (signup.py, www/login.html): our form replaces Frappe's email-only one.
signup_form_template = "rukman_classes/templates/signup.html"
override_whitelisted_methods["frappe.core.doctype.user.user.sign_up"] = "rukman_classes.signup.block_frappe_sign_up"

# Jobs and programming exercises are not used: nobody may read or write them (access.py).
has_permission = {
	doctype: "rukman_classes.access.deny_unused"
	for doctype in ("Job Opportunity", "LMS Job Application", "LMS Programming Exercise", "LMS Programming Exercise Submission")
}
permission_query_conditions = {
	doctype: "rukman_classes.access.deny_unused_query"
	for doctype in ("Job Opportunity", "LMS Job Application", "LMS Programming Exercise", "LMS Programming Exercise Submission")
}

# Sinhala / English (i18n.py). LMS UI strings: translations/si.csv.
on_session_creation = ["rukman_classes.i18n.on_login"]
jinja = {"methods": ["rukman_classes.i18n.jinja_t", "rukman_classes.i18n.current_lang"]}
