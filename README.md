# LMS-Rukman — Rukman Classes

Custom Frappe app for නීතිඥ රුක්මන් පලිහපිටිය's government competitive exam classes
(SLAS, CE, IRD, LLB, GS, PG, GT), built on top of Frappe LMS without modifying core apps.

## Contents

| Path | What |
|---|---|
| `rukman_classes/www/login.*` | Branded Sinhala login page (overrides Frappe's `/login`) |
| `rukman_classes/www/_lms.*` + `public/css/theme.css` | Brand theme injected into the LMS UI |
| `rukman_classes/api.py`, `www/dashboard.*`, `frontend/` | Role-based `/dashboard` (Vue) — **work in progress** |
| `rukman_classes/demo.py` | Idempotent demo data (courses, batches, students) |
| `landing/` | Public landing page (React + Vite + framer-motion) |

## Install

```bash
bench get-app https://github.com/avishkasenanayake997-glitch/LMS-Rukman.git
bench --site <lms-site> install-app rukman_classes
# optional demo data
bench --site <lms-site> execute rukman_classes.demo.setup
# landing page URL used by the login page
bench --site <lms-site> set-config landing_url http://localhost:5173
```

Requires Frappe v16 and LMS v16.

## Landing page

```bash
cd landing
npm install
npm run dev        # http://localhost:5173
# VITE_LMS_URL=https://lms.example.com npm run build
```

## Notes

- Demo users use a shared demo password — never load demo data on a production site.
- Creating LMS live classes requires a Google Calendar connection.

#### License

mit
