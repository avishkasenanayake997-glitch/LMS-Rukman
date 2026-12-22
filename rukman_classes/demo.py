"""Demo data for Rukman Palihapitiya's exam classes.

Run:   bench --site lms.localhost execute rukman_classes.demo.setup
Safe to run again: existing records (matched by email or title) are reused, not duplicated.
Dates are relative to today, so the demo always has ongoing and upcoming batches.

Every demo user's password is DEMO_PASSWORD. Change or delete these users before going live.
"""

import json
import random
import string

import frappe
from frappe.utils import add_days, getdate, now, today

DEMO_PASSWORD = "Demo@2026"
IMG = "/assets/rukman_classes/img"
CATEGORY = "රජයේ තරග විභාග"
TZ = "Asia/Colombo"
ZOOM_DEMO = "https://zoom.us/j/0000000000"  # placeholder link, not a real meeting

# ---------------------------------------------------------------------------
# People
# ---------------------------------------------------------------------------
LECTURERS = {
	"rukman": ("rukman@example.com", "රුක්මන්", "පලිහපිටිය", ["Moderator", "Course Creator", "Batch Evaluator"], "rukman.webp",
		"නීතිඥ · බුද්ධි පරීක්ෂණය"),
	"sujeewa": ("sujeewa@example.com", "සුජීව", "ඒකනායක", ["Course Creator"], "sujeewa.webp", "නීතිඥ · සාමාන්‍ය දැනීම"),
	"wijayanga": ("wijayanga@example.com", "විජයංග", "ලියනගේ", ["Course Creator"], "wijayanga.webp", "කථිකාචාර්ය · අවබෝධය"),
	"ariyapala": ("ariyapala@example.com", "වී.එම්.", "ආරියපාල", ["Course Creator"], "ariyapala.webp", "සාමාන්‍ය දැනීම (අධ්‍යාපනය)"),
	"chaminda": ("chaminda@example.com", "චමින්ද", "ඒකනායක", ["Course Creator"], None, "ශ්‍රී ලංකා පරිපාලන සේවය"),
}
STUDENTS = {
	"kasun": ("kasun@example.com", "කසුන්", "පෙරේරා"),
	"nadeesha": ("nadeesha@example.com", "නදීෂා", "සිල්වා"),
	"tharindu": ("tharindu@example.com", "තරිඳු", "ජයසිංහ"),
	"ishara": ("ishara@example.com", "ඉෂාරා", "බණ්ඩාර"),
	"dilini": ("dilini@example.com", "දිලිනි", "රත්නායක"),
	"chamara": ("chamara@example.com", "චාමර", "වික්‍රමසිංහ"),
}

# Sign-up details for the demo students (Student Profile). Numbers are made up.
STUDENT_DETAILS = {
	"kasun": ("199512345678", "0771234501", "0771234501", "අංක 24, ගාලු පාර, පානදුර"),
	"nadeesha": ("987654321V", "0712345602", "0762345602", "අංක 8/1, මහනුවර පාර, කෑගල්ල"),
	"tharindu": ("199823456789", "0703456703", None, "අංක 112, පොළොන්නරුව පාර, දඹුල්ල"),
	"ishara": ("200056789012", "0754567804", "0754567804", "අංක 3, පන්සල පාර, මාතර"),
	"dilini": ("975432109V", "0725678905", "0775678905", "අංක 56/A, නුවර පාර, කුරුණෑගල"),
	"chamara": ("199367890123", "0786789006", None, "අංක 19, මුහුදු පාර, හලාවත"),
}
STUDENT_IMG = "/assets/rukman_classes/img/demo/students"

# Staff Profile details. Rukman's WhatsApp is the public class number from the posters;
# everything else is made up.
STAFF_DETAILS = {
	"rukman@example.com": ("නීතිඥ · ප්‍රධාන කථිකාචාර්ය සහ පන්ති අධිපති", "0716222154", "0716222154",
		"rukman@example.com", "197812345678", "අංක 45, නීතිඥ මාවත, කොළඹ 12"),
	"sujeewa@example.com": ("කථිකාචාර්ය · සාමාන්‍ය දැනීම", "0712233441", "0712233441",
		"sujeewa@example.com", "198223456789", "අංක 7, ලේක් පාර, කුරුණෑගල"),
	"wijayanga@example.com": ("කථිකාචාර්ය · අවබෝධය සහ භාෂා හැකියාව", "0773344552", "0773344552",
		"wijayanga@example.com", "856789012V", "අංක 102, කැන්ඩි පාර, කඩවත"),
	"ariyapala@example.com": ("කථිකාචාර්ය · සාමාන්‍ය දැනීම (අධ්‍යාපනය)", "0704455663", None,
		"ariyapala@example.com", "197034567890", "අංක 15, පාසල් මාවත, ගම්පහ"),
	"chaminda@example.com": ("කථිකාචාර්ය · ශ්‍රී ලංකා පරිපාලන සේවය", "0765566774", "0765566774",
		"chaminda@example.com", "198845678901", "අංක 33, නව නගරය, අනුරාධපුරය"),
	"Administrator": ("පද්ධති පරිපාලක · Rukman Classes LMS", "0716222155", "0716222154",
		"admin@example.com", None, "Rukman Classes කාර්යාලය, කොළඹ 12"),
}
STAFF_IMG = "/assets/rukman_classes/img/demo/staff"


# ---------------------------------------------------------------------------
# Lesson content helpers (Editor.js format used by Frappe Learning)
# ---------------------------------------------------------------------------
def _id():
	return "".join(random.choices(string.ascii_letters + string.digits, k=10))


def h(text, level=3):
	return {"id": _id(), "type": "header", "data": {"text": text, "level": level}}


def p(text):
	return {"id": _id(), "type": "paragraph", "data": {"text": text}}


def ul(*items, ordered=False):
	return {"id": _id(), "type": "list", "data": {
		"style": "ordered" if ordered else "unordered",
		"items": [{"content": i, "items": []} for i in items]}}


def quiz_block(quiz):
	return {"id": _id(), "type": "quiz", "data": {"quiz": quiz}}


def doc(*blocks):
	return json.dumps({"time": 1766300000000, "blocks": list(blocks), "version": "2.29.0"}, ensure_ascii=False)


# ---------------------------------------------------------------------------
# Quizzes (questions and answers checked)
# ---------------------------------------------------------------------------
QUIZZES = {
	"iq-series": ("සංඛ්‍යා ශ්‍රේණි – පුහුණු ප්‍රශ්න", [
		("ඊළඟ සංඛ්‍යාව කුමක්ද? 2, 4, 8, 16, ...", ["24", "32", "30", "64"], 2),
		("ඊළඟ සංඛ්‍යාව කුමක්ද? 3, 6, 11, 18, 27, ...", ["36", "38", "40", "35"], 2),
		("ඊළඟ සංඛ්‍යාව කුමක්ද? 1, 1, 2, 3, 5, 8, ...", ["11", "12", "13", "16"], 3),
		("ඊළඟ සංඛ්‍යාව කුමක්ද? 100, 90, 81, 73, ...", ["66", "65", "64", "67"], 1),
		("ඊළඟ සංඛ්‍යාව කුමක්ද? 2, 6, 12, 20, 30, ...", ["40", "42", "44", "36"], 2),
	]),
	"gk-sl": ("ශ්‍රී ලංකාව – සාමාන්‍ය දැනීම", [
		("ශ්‍රී ලංකාවේ පළාත් ගණන කීයද?", ["7", "8", "9", "10"], 3),
		("ශ්‍රී ලංකාවේ දිස්ත්‍රික්ක ගණන කීයද?", ["22", "24", "25", "26"], 3),
		("වත්මන් ආණ්ඩුක්‍රම ව්‍යවස්ථාව සම්මත වූ වර්ෂය කුමක්ද?", ["1972", "1978", "1948", "1987"], 2),
		("ශ්‍රී ලංකාවේ දිගම ගඟ කුමක්ද?", ["කැලණි ගඟ", "කළු ගඟ", "මහවැලි ගඟ", "වලවේ ගඟ"], 3),
		("ශ්‍රී ලංකාවේ උසම කඳු මුදුන කුමක්ද?", ["ශ්‍රී පාදය", "පිදුරුතලාගල", "කිරිගල්පොත්ත", "තොටුපොළ කන්ද"], 2),
	]),
}


# ---------------------------------------------------------------------------
# Courses: (key, title, intro, instructor key, image, chapters)
# chapters: [(chapter title, [(lesson title, blocks or "QUIZ:<key>")])]
# ---------------------------------------------------------------------------
COURSES = [
	("iq", "බුද්ධි පරීක්ෂණය – සම්පූර්ණ පාඨමාලාව",
	 "රජයේ තරග විභාග සඳහා බුද්ධි පරීක්ෂණ ප්‍රශ්න විසඳන ක්‍රම, කෙටි ක්‍රම සහ ප්‍රශ්න පත්‍ර පුහුණුව.",
	 "rukman", "iq.webp", [
		("සංඛ්‍යා ශ්‍රේණි", [
			("සංඛ්‍යා ශ්‍රේණි හඳුනාගැනීම", [
				h("සංඛ්‍යා ශ්‍රේණියක් යනු කුමක්ද?"),
				p("සංඛ්‍යා ශ්‍රේණියක් යනු යම් නීතියකට අනුව පිළිවෙළට සකස් වූ සංඛ්‍යා පෙළකි. ඊළඟ සංඛ්‍යාව සොයන්න නම් එම නීතිය හඳුනාගත යුතුය."),
				h("බලන්න ඕන පියවර"),
				ul("අනුයාත සංඛ්‍යා අතර <b>වෙනස</b> බලන්න (උදා: 3, 6, 11, 18 → +3, +5, +7).",
				   "වෙනස නොගැළපේ නම් <b>අනුපාතය</b> බලන්න (උදා: 2, 4, 8, 16 → ×2).",
				   "පෙර සංඛ්‍යා දෙක <b>එකතු කිරීම</b> වැනි රටා බලන්න (1, 1, 2, 3, 5, 8).",
				   "වර්ග (1, 4, 9, 16) සහ n(n+1) (2, 6, 12, 20) වැනි සුලබ රටා මතක තබාගන්න.", ordered=True),
				p("<b>උපදෙස:</b> විභාගයේදී එක ප්‍රශ්නයකට තත්පර 40කට වඩා ගත නොකරන්න. නොහැකි නම් ඊළඟට යන්න."),
			]),
			("ප්‍රශ්න පත්‍ර පුහුණුව – සංඛ්‍යා ශ්‍රේණි", "QUIZ:iq-series"),
		]),
		("තාර්කික තර්කනය", [
			("සම්බන්ධතා සහ සාදෘශ්‍ය", [
				h("සාදෘශ්‍ය ප්‍රශ්න"),
				p("පළමු යුගලයේ සම්බන්ධතාවය දෙවන යුගලයටත් යෙදිය යුතුය. උදා: <i>පොත : පුස්තකාලය :: රථය : ?</i> → ගරාජය."),
				ul("කොටස සහ සම්පූර්ණය", "භාවිතය සහ මෙවලම", "ප්‍රතිවිරුද්ධ පද", "හේතුව සහ ප්‍රතිඵලය"),
			]),
			("කේත කිරීම සහ විකේත කිරීම", [
				h("අකුරු කේත"),
				p("එක් එක් අකුර නියත ස්ථාන ගණනකින් ඉදිරියට හෝ පසුපසට මාරු කරන රටා බහුලය. උදා: CAT → DBU (හැම අකුරක්ම +1)."),
				p("ඉංග්‍රීසි හෝඩියේ අකුරුවල ස්ථාන අංක (A=1 ... Z=26) මතක තබාගැනීමෙන් වේගයෙන් විසඳිය හැක."),
			]),
		]),
		("රූප සහ ආකෘති", [
			("රූප ශ්‍රේණි", [
				h("රූප ශ්‍රේණියක ඊළඟ රූපය"),
				ul("භ්‍රමණය (අංශක 45, 90, 180)", "කොටස් එකතු වීම හෝ අඩු වීම", "වර්ණ හෝ සෙවණ මාරු වීම", "පිහිටීම වෙනස් වීම"),
			]),
			("කැඩපත් සහ ජල ප්‍රතිබිම්බ", [
				p("කැඩපත් ප්‍රතිබිම්බයේදී වම සහ දකුණ මාරු වේ; ජල ප්‍රතිබිම්බයේදී උඩ සහ යට මාරු වේ."),
			]),
		]),
	]),
	("gk", "සාමාන්‍ය දැනීම – ශ්‍රී ලංකාව සහ ලෝකය",
	 "ආණ්ඩුක්‍රමය, භූගෝලය, ඉතිහාසය සහ වත්මන් සිදුවීම් – තරග විභාග සඳහා අවශ්‍ය කරුණු.",
	 "sujeewa", "gk.webp", [
		("ශ්‍රී ලංකා ආණ්ඩුක්‍රම ව්‍යවස්ථාව", [
			("ආණ්ඩුක්‍රම ව්‍යවස්ථාවේ මූලික කරුණු", [
				h("1978 ආණ්ඩුක්‍රම ව්‍යවස්ථාව"),
				p("ශ්‍රී ලංකා ප්‍රජාතාන්ත්‍රික සමාජවාදී ජනරජයේ වත්මන් ආණ්ඩුක්‍රම ව්‍යවස්ථාව 1978 දී සම්මත විය."),
				ul("විධායක ජනාධිපති ක්‍රමය", "පළාත් සභා 13 වන සංශෝධනය මගින් (1987)", "මූලික අයිතිවාසිකම් III වන පරිච්ඡේදයේ"),
			]),
		]),
		("ශ්‍රී ලංකා භූගෝලය", [
			("පළාත්, දිස්ත්‍රික්ක සහ ගංගා", [
				ul("පළාත් 9යි, දිස්ත්‍රික්ක 25යි.", "දිගම ගඟ මහවැලි ගඟයි.", "උසම කඳු මුදුන පිදුරුතලාගලයි."),
			]),
			("පුහුණු ප්‍රශ්න – ශ්‍රී ලංකාව", "QUIZ:gk-sl"),
		]),
	]),
	("comp", "අවබෝධය සහ භාෂා හැකියාව",
	 "ඡේද අවබෝධය, වාක්‍ය නිවැරදි කිරීම සහ භාෂා හැකියාව සඳහා ක්‍රමානුකූල පුහුණුව.",
	 "wijayanga", "comp.webp", [
		("ඡේද අවබෝධය", [
			("ඡේදයක් කියවන ක්‍රමය", [
				ul("පළමුව ප්‍රශ්න කියවන්න, පසුව ඡේදය කියවන්න.", "එක් එක් ඡේදයේ ප්‍රධාන අදහස සලකුණු කරන්න.",
				   "පිළිතුර ඡේදයේ ඇති කරුණු මත පමණක් පදනම් කරන්න.", ordered=True),
			]),
		]),
		("වාක්‍ය නිවැරදි කිරීම", [
			("කර්තෘ – ක්‍රියා ගැළපීම", [
				p("ලිඛිත සිංහලයේදී කර්තෘට අනුව ක්‍රියා පදය වෙනස් වේ. උදා: <i>මම යමි</i>, <i>අපි යමු</i>, <i>ඔහු යයි</i>."),
			]),
		]),
	]),
	("slas", "ශ්‍රී ලංකා පරිපාලන සේවය – විෂය කරුණු",
	 "SLAS III ශ්‍රේණිය විවෘත සහ සීමිත තරග විභාග සඳහා රාජ්‍ය පරිපාලනය පිළිබඳ කරුණු.",
	 "chaminda", "slas-c.webp", [
		("රාජ්‍ය පරිපාලනය", [
			("රාජ්‍ය සේවයේ ව්‍යුහය", [
				p("අමාත්‍යාංශ, දෙපාර්තමේන්තු සහ ප්‍රාදේශීය ලේකම් කාර්යාල අතර සම්බන්ධතාවය සහ කාර්යභාරය."),
			]),
			("ආයතන සංග්‍රහය හැඳින්වීම", [
				p("රජයේ නිලධාරීන්ගේ පත්වීම්, නිවාඩු, විනය වැනි කරුණු පාලනය කරන නීති සංග්‍රහයයි."),
			]),
		]),
	]),
	("edu", "සාමාන්‍ය දැනීම – අධ්‍යාපනය",
	 "උපාධිධාරී ගුරු තරග විභාගය සඳහා අධ්‍යාපන ප්‍රතිපත්ති සහ ළමා මනෝවිද්‍යාව.",
	 "ariyapala", "edu.webp", [
		("අධ්‍යාපන ප්‍රතිපත්ති", [
			("ශ්‍රී ලංකා අධ්‍යාපන ක්‍රමය", [
				p("ප්‍රාථමික, ද්විතීයික සහ උසස් අධ්‍යාපන අවධි සහ ඒවායේ අරමුණු."),
			]),
		]),
		("ළමා මනෝවිද්‍යාව", [
			("ළමා සංවර්ධනයේ අවධි", [
				p("ශාරීරික, මානසික, සමාජීය සහ චිත්තවේගීය සංවර්ධනය පිළිබඳ මූලික සිද්ධාන්ත."),
			]),
		]),
	]),
]

# ---------------------------------------------------------------------------
# Batches: (key, code, title, exam, start offset days, weeks, lecturers, course keys, image, seats)
# ---------------------------------------------------------------------------
BATCHES = [
	("slas", "SLAS", "ශ්‍රී ලංකා පරිපාලන සේවය III – 2026 (SLAS)", "ශ්‍රී ලංකා පරිපාලන සේවය III ශ්‍රේණිය – විවෘත/සීමිත තරග විභාගය",
	 -14, 14, ["rukman", "chaminda"], ["iq", "slas"], "slas.webp", 150),
	("ce", "CE", "පොදු තරග විභාගය – 2026 (CE)", "දීප ව්‍යාප්ත සේවා බඳවා ගැනීමේ පොදු තරග විභාගය",
	 -27, 12, ["rukman", "wijayanga"], ["iq", "comp"], "ce.webp", 200),
	("ird", "IRD", "ශ්‍රී ලංකා දේශීය ආදායම් සේවය – 2026 (IRD)", "ශ්‍රී ලංකා දේශීය ආදායම් සේවය බඳවා ගැනීමේ විවෘත තරග විභාගය",
	 21, 10, ["rukman", "sujeewa", "wijayanga"], ["iq", "gk", "comp"], "ird.webp", 150),
	("llb", "LLB", "විවෘත විශ්වවිද්‍යාලය නීති ප්‍රවේශය – 2026 (LLB)", "LL.B Entrance (OUSL) – Theory & Paper Class",
	 27, 8, ["rukman"], ["iq", "gk", "comp"], "llb.webp", 120),
	("gs", "GS", "ග්‍රාම නිලධාරී – 2026 (GS)", "ග්‍රාම නිලධාරී බඳවා ගැනීමේ විවෘත තරග විභාගය",
	 34, 10, ["rukman"], ["iq", "gk"], "gs.webp", 200),
	("pg", "PG", "බන්ධනාගාර නියාමක – 2026 (PG)", "බන්ධනාගාර නියාමක බඳවා ගැනීම – පුරප්පාඩු 479",
	 41, 8, ["rukman"], ["iq", "gk"], "pg.webp", 200),
	("gt", "GT", "උපාධිධාරී ගුරු – 2026 (GT)", "උපාධිධාරී ගුරු බඳවා ගැනීමේ විවෘත තරග විභාගය",
	 48, 10, ["rukman", "sujeewa", "ariyapala"], ["iq", "edu"], "gt.webp", 200),
]

ENROLMENTS = {
	"slas": ["kasun", "nadeesha", "tharindu"],
	"ce": ["kasun", "ishara", "dilini", "chamara"],
	"ird": ["nadeesha"],
	"llb": ["tharindu"],
}

# Live classes: (batch key, title, lecturer key, day offset, time, minutes)
LIVE_CLASSES = [
	("slas", "බුද්ධි පරීක්ෂණය – සංඛ්‍යා ශ්‍රේණි (පසුගිය පන්තිය)", "rukman", -7, "19:30:00", 150),
	("slas", "බුද්ධි පරීක්ෂණය – තාර්කික තර්කනය", "rukman", 0, "19:30:00", 150),
	("ce", "අවබෝධය – ඡේද අවබෝධය", "wijayanga", 2, "19:30:00", 120),
	("slas", "SLAS – රාජ්‍ය පරිපාලනය", "chaminda", 6, "09:00:00", 180),
	("ce", "බුද්ධි පරීක්ෂණය – රූප ශ්‍රේණි", "rukman", 7, "19:30:00", 150),
]


# ---------------------------------------------------------------------------
def setup():
	frappe.set_user("Administrator")
	frappe.flags.mute_emails = True
	ensure_category()
	lect = {k: ensure_user(*v[:4], image=v[4], bio=v[5]) for k, v in LECTURERS.items()}
	studs = {k: ensure_user(*v, roles=["LMS Student"]) for k, v in STUDENTS.items()}
	quizzes = {k: ensure_quiz(k, *v) for k, v in QUIZZES.items()}
	courses = {c[0]: ensure_course(c, lect, quizzes) for c in COURSES}
	batches = {b[0]: ensure_batch(b, lect, courses) for b in BATCHES}
	for bk, members in ENROLMENTS.items():
		for s in members:
			ensure_batch_enrolment(batches[bk], studs[s])
	for lc in LIVE_CLASSES:
		ensure_live_class(lc, batches, lect)
	frappe.db.commit()
	add_student_progress(studs["kasun"], courses["iq"], quizzes["iq-series"])
	add_notifications(studs["kasun"], lect["rukman"], batches)
	for key, email in studs.items():
		ensure_student_profile(key, email)
	for user in STAFF_DETAILS:
		ensure_staff_profile(user)
	hide_sample_content()
	frappe.db.set_single_value("Website Settings", "app_name", "Rukman Classes")
	frappe.db.commit()
	frappe.clear_cache()
	print("Demo data ready. Password for every demo user:", DEMO_PASSWORD)


def ensure_category():
	if not frappe.db.exists("LMS Category", CATEGORY):
		frappe.get_doc({"doctype": "LMS Category", "category": CATEGORY}).insert()


def ensure_user(email, first, last, roles, image=None, bio=None):
	if frappe.db.exists("User", email):
		user = frappe.get_doc("User", email)
	else:
		user = frappe.get_doc({"doctype": "User", "email": email, "first_name": first, "last_name": last,
			"send_welcome_email": 0, "user_image": f"{IMG}/{image}" if image else None,
			"headline": bio, "bio": bio})
		user.flags.no_welcome_mail = True
		user.insert()
	have = {r.role for r in user.roles}
	for r in roles:
		if r not in have:
			user.append("roles", {"role": r})
	user.save()
	from frappe.utils.password import update_password
	update_password(email, DEMO_PASSWORD)
	return email


def ensure_student_profile(key, email):
	"""Approved Student Profile + avatar + login mobile number, as if the student signed up."""
	nic, mobile, whatsapp, address = STUDENT_DETAILS[key]
	user = frappe.get_doc("User", email)
	user.mobile_no = mobile
	user.user_image = f"{STUDENT_IMG}/{key}.webp"
	user.save()
	values = {
		"user": email,
		"status": "Approved",
		"full_name": user.full_name,
		"nic": nic,
		"username": user.username,
		"email": email,
		"mobile_no": mobile,
		"whatsapp_no": whatsapp,
		"address": address,
		"photo": user.user_image,
		"approved_by": "rukman@example.com",
	}
	name = frappe.db.get_value("Student Profile", {"user": email})
	profile = frappe.get_doc("Student Profile", name) if name else frappe.new_doc("Student Profile")
	profile.update(values)
	profile.approved_on = profile.approved_on or frappe.utils.now_datetime()
	profile.save()
	profile.db_set("owner", email, update_modified=False)


def ensure_staff_profile(user):
	designation, mobile, whatsapp, email, nic, address = STAFF_DETAILS[user]
	if user == "Administrator" and not frappe.db.get_value("User", user, "user_image"):
		frappe.db.set_value("User", user, "user_image", f"{STAFF_IMG}/admin.webp")
	# The mobile number is also a way to sign in; skip it if someone else already uses it.
	if not frappe.db.exists("User", {"mobile_no": mobile, "name": ("!=", user)}):
		frappe.db.set_value("User", user, "mobile_no", mobile)
	name = frappe.db.get_value("Staff Profile", {"user": user})
	profile = frappe.get_doc("Staff Profile", name) if name else frappe.new_doc("Staff Profile")
	profile.update({
		"user": user,
		"designation": designation,
		"mobile_no": mobile,
		"whatsapp_no": whatsapp,
		"email": email,
		"nic": nic,
		"address": address,
		"show_contact_to_students": 1,
	})
	profile.save()


def ensure_quiz(key, title, questions):
	name = frappe.db.get_value("LMS Quiz", {"title": title})
	if name:
		return name
	rows = []
	for text, options, correct in questions:
		q = {"doctype": "LMS Question", "question": text, "type": "Choices", "marks": 1}
		for i, o in enumerate(options, 1):
			q[f"option_{i}"] = o
			q[f"is_correct_{i}"] = int(i == correct)
		rows.append({"question": frappe.get_doc(q).insert().name, "marks": 1})
	quiz = frappe.get_doc({"doctype": "LMS Quiz", "title": title, "questions": rows, "passing_percentage": 60,
		"total_marks": len(rows), "max_attempts": 0, "show_answers": 1, "show_submission_history": 1})
	return quiz.insert().name


def ensure_course(c, lect, quizzes):
	key, title, intro, instructor, image, chapters = c
	name = frappe.db.get_value("LMS Course", {"title": title})
	if name:
		return name
	course = frappe.get_doc({
		"doctype": "LMS Course", "title": title, "short_introduction": intro,
		"description": f"<p>{intro}</p><p>කථිකාචාර්ය: {frappe.db.get_value('User', lect[instructor], 'full_name')}</p>",
		"published": 1, "published_on": today(), "status": "Approved", "category": CATEGORY,
		"image": f"{IMG}/demo/{image}", "instructors": [{"instructor": lect[instructor]}],
		"enable_certification": 1, "card_gradient": "Red",
	}).insert()
	for ch_title, lessons in chapters:
		chapter = frappe.get_doc({"doctype": "Course Chapter", "course": course.name, "title": ch_title}).insert()
		for i, (l_title, body) in enumerate(lessons):
			if isinstance(body, str) and body.startswith("QUIZ:"):
				content = doc(p("පහත ප්‍රශ්න කර බලන්න. ලකුණු 60%ක් ලබාගත් විට සමත්."), quiz_block(quizzes[body[5:]]))
			else:
				content = doc(*body)
			lesson = frappe.get_doc({"doctype": "Course Lesson", "chapter": chapter.name, "course": course.name,
				"title": l_title, "content": content, "include_in_preview": int(i == 0)}).insert()
			chapter.reload()
			if lesson.name not in [r.lesson for r in chapter.lessons]:
				chapter.append("lessons", {"lesson": lesson.name})
				chapter.save()
		course.reload()
		if chapter.name not in [r.chapter for r in course.chapters]:
			course.append("chapters", {"chapter": chapter.name})
			course.save()
	return course.name


def ensure_batch(b, lect, courses):
	key, code, title, exam, start, weeks, lecturers, course_keys, image, seats = b
	name = frappe.db.get_value("LMS Batch", {"title": title})
	if name:
		return name
	start_date = add_days(today(), start)
	names = ", ".join(frappe.db.get_value("User", lect[k], "full_name") for k in lecturers)
	details = f"""
<h3>{exam}</h3>
<p><b>පන්ති කේතය:</b> {code} &nbsp;·&nbsp; <b>ආරම්භය:</b> {getdate(start_date).strftime('%Y-%m-%d')} &nbsp;·&nbsp; <b>Zoom ඔන්ලයින්</b></p>
<p>🎁 <b>ආරම්භක සම්මන්ත්‍රණය නොමිලේ.</b> සියලු දෙනා එකට සජීවීව ඉගෙන ගන්නා පන්තියකි.</p>
<h4>කථිකාචාර්යවරු</h4><p>{names}</p>
<h4>පන්ති කාලය</h4><p>සතියේ දින 2ක් · රාත්‍රී 7.30 – 10.00 (සෙනසුරාදා උදේ 9.00 විශේෂ පන්ති)</p>
<h4>ලියාපදිංචිය</h4><p>නම, ලිපිනය සහ <b>{code}</b> ලෙස සඳහන් කර WhatsApp කරන්න: <b>0716 222 154</b></p>
"""
	batch = frappe.get_doc({
		"doctype": "LMS Batch", "title": title, "description": exam,
		"start_date": start_date, "end_date": add_days(start_date, weeks * 7),
		"start_time": "19:30:00", "end_time": "22:00:00", "timezone": TZ,
		"batch_details": details, "published": 1, "medium": "Online", "category": CATEGORY,
		"seat_count": seats, "allow_self_enrollment": 1, "certification": 1,
		"meta_image": f"{IMG}/demo/{image}", "conferencing_provider": "Zoom",
		"instructors": [{"instructor": lect[k]} for k in lecturers],
		"courses": [{"course": courses[k]} for k in course_keys],
	})
	return batch.insert().name


def ensure_batch_enrolment(batch, member):
	if not frappe.db.exists("LMS Batch Enrollment", {"batch": batch, "member": member}):
		frappe.get_doc({"doctype": "LMS Batch Enrollment", "batch": batch, "member": member}).insert()


def ensure_live_class(lc, batches, lect):
	bk, title, host, offset, time, minutes = lc
	if frappe.db.exists("LMS Live Class", {"title": title, "batch_name": batches[bk]}):
		return
	live = frappe.get_doc({"doctype": "LMS Live Class", "title": title, "batch_name": batches[bk], "host": lect[host],
		"date": add_days(today(), offset), "time": time, "duration": minutes, "timezone": TZ,
		"conferencing_provider": "Zoom", "join_url": ZOOM_DEMO, "start_url": ZOOM_DEMO,
		"description": "Demo පන්තිය – Zoom සබැඳිය උදාහරණයක් පමණි."})
	# Saved directly: a normal insert sends calendar invites, which needs a Google Calendar
	# connection. Demo classes don't need invites.
	live.set_new_name()
	live.owner = live.modified_by = "Administrator"
	live.creation = live.modified = now()
	live.db_insert()


def add_student_progress(student, course, quiz):
	"""Kasun has finished the first three IQ lessons and passed the number-series quiz."""
	from lms.lms.doctype.course_lesson.course_lesson import save_progress

	if not frappe.db.exists("LMS Enrollment", {"member": student, "course": course}):
		frappe.get_doc({"doctype": "LMS Enrollment", "member": student, "course": course, "member_type": "Student"}).insert()
		frappe.db.commit()
	lessons = frappe.db.sql("""select l.name from `tabCourse Lesson` l join `tabCourse Chapter` c on c.name = l.chapter
		where l.course = %s order by c.name, l.name limit 3""", course, pluck=True)
	frappe.set_user(student)
	for lesson in lessons:
		save_progress(lesson, course)
	frappe.set_user("Administrator")
	if not frappe.db.exists("LMS Quiz Submission", {"quiz": quiz, "member": student}):
		frappe.get_doc({"doctype": "LMS Quiz Submission", "quiz": quiz, "member": student, "course": course,
			"score": 4, "score_out_of": 5, "percentage": 80, "passing_percentage": 60}).insert(ignore_permissions=True)


def add_notifications(student, sender, batches):
	notes = [
		("SLAS සජීවී පන්තිය අද රාත්‍රී 7.30ට ආරම්භ වේ. Zoom හරහා එක්වන්න.", "slas"),
		("CE: ඡේද අවබෝධය පන්තිය අනිද්දා රාත්‍රී 7.30ට.", "ce"),
		("නව ප්‍රශ්න පත්‍රයක් එක් කළා: සංඛ්‍යා ශ්‍රේණි – පුහුණු ප්‍රශ්න.", "slas"),
	]
	for subject, bk in notes:
		if not frappe.db.exists("Notification Log", {"for_user": student, "subject": subject}):
			frappe.get_doc({"doctype": "Notification Log", "for_user": student, "from_user": sender, "type": "Alert",
				"subject": subject, "email_content": subject, "document_type": "LMS Batch",
				"document_name": batches[bk]}).insert(ignore_permissions=True)


def hide_sample_content():
	"""Unpublish the sample content that ships with Frappe Learning (not deleted)."""
	for course in ("a-guide-to-frappe-learning", "full-stack-web-development-with-mern"):
		if frappe.db.exists("LMS Course", course):
			frappe.db.set_value("LMS Course", course, "published", 0)
	for batch in ("course-builders-cohort",):
		if frappe.db.exists("LMS Batch", batch):
			frappe.db.set_value("LMS Batch", batch, "published", 0)
