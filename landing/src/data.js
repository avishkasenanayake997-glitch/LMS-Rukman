// All page content lives here. Edit this file to change batches, lecturers and results.
// Text shown to visitors is { si, en }: Sinhala and English. Codes, years and qualifications are the same in both.

const SUBJECT = {
  iq: { si: "බුද්ධි පරීක්ෂණය", en: "Intelligence test (IQ)" },
  gk: { si: "සාමාන්‍ය දැනීම", en: "General knowledge" },
  comp: { si: "අවබෝධය", en: "Comprehension" },
  gkEdu: { si: "සාමාන්‍ය දැනීම (අධ්‍යාපනය)", en: "General knowledge (Education)" },
  admin: { si: "පරිපාලන සේවය", en: "Administrative service" },
  slas: { si: "ශ්‍රී ලංකා පරිපාලන සේවය", en: "Sri Lanka Administrative Service" },
};
const ATTORNEY = { si: "නීතිඥ", en: "Attorney-at-Law" };

export const RUKMAN = {
  title: ATTORNEY,
  name: { si: "රුක්මන් පලිහපිටිය", en: "Rukman Palihapitiya" },
  role: "Attorney-at-Law",
  photo: "/img/rukman-hero.webp",
  quals: [
    "B.A. (Sp) University of Ruhuna",
    "M.A. University of Kelaniya",
    "LL.B. Open University of Sri Lanka",
    "Notary Public and Commissioner for Oath",
    "Company Secretary",
  ],
};

export const LECTURERS = {
  rukman: { title: ATTORNEY, name: RUKMAN.name, subject: SUBJECT.iq, photo: "/img/rukman.webp", quals: RUKMAN.quals },
  sujeewa: { title: ATTORNEY, name: { si: "සුජීව ඒකනායක", en: "Sujeewa Ekanayake" }, subject: SUBJECT.gk, photo: "/img/sujeewa.webp",
    quals: ["B.A. (Sp) University of Peradeniya", "LL.B. Open University of Sri Lanka", "Notary Public and Commissioner for Oath", "Company Secretary"] },
  wijayanga: { title: { si: "කථිකාචාර්ය", en: "Lecturer" }, name: { si: "විජයංග ලියනගේ", en: "Wijayanga Liyanage" }, subject: SUBJECT.comp, photo: "/img/wijayanga.webp",
    quals: ["B.A (Sp) Sinhala (1st Class) University of Peradeniya", "Former Assistant Lecturer, Department of Sinhala, University of Peradeniya"] },
  ariyapala: { title: "", name: { si: "වී.එම්. ආරියපාල", en: "V.M. Ariyapala" }, subject: SUBJECT.gkEdu, photo: "/img/ariyapala.webp",
    quals: ["B.A. (Geo) Sp. (J'pura)", "PGDE (Pera)", "M.Sc in Ed (UK)", "PGDEM (NIE)"] },
  chaminda: { title: "", name: { si: "චමින්ද ඒකනායක", en: "Chaminda Ekanayake" }, subject: SUBJECT.slas, photo: null, quals: [] },
};

// open: true  -> shown under "upcoming batches" with register buttons.
// seminar / start: fill in when known, e.g. { date: "2027-01-10", time: "19:30" }. null shows "coming soon".
// si / en: the exam's name in each language (en is also shown as the small subtitle in Sinhala).
export const EXAMS = [
  { code: "SLAS", si: "ශ්‍රී ලංකා පරිපාලන සේවය III ශ්‍රේණිය", en: "Sri Lanka Administrative Service", year: 2026,
    sub: { si: "විවෘත / සීමිත තරග විභාගය", en: "Open / limited competitive exam" },
    lecturers: [["rukman", SUBJECT.iq], ["chaminda", SUBJECT.admin]], open: true, seminar: null, firstMonthFree: false,
    extra: { si: "SLAS IQ Class ද පවතී", en: "SLAS IQ class also available" } },
  { code: "CE", si: "පොදු තරග විභාගය", en: "Combined Services Exam", year: 2026,
    sub: { si: "දීප ව්‍යාප්ත සේවා බඳවා ගැනීම", en: "Island-wide service recruitment" },
    lecturers: [["rukman", SUBJECT.iq], ["wijayanga", SUBJECT.comp]], open: true, seminar: null, firstMonthFree: true, whatsapp: "0775 640 566" },
  { code: "IRD", si: "ශ්‍රී ලංකා දේශීය ආදායම් සේවය", en: "Inland Revenue Service", year: 2026,
    sub: { si: "විවෘත තරග විභාගය", en: "Open competitive exam" },
    lecturers: [["rukman", SUBJECT.iq], ["sujeewa", SUBJECT.gk], ["wijayanga", SUBJECT.comp]], open: true, seminar: null, firstMonthFree: false },
  { code: "LLB", si: "විවෘත විශ්වවිද්‍යාලය නීති ප්‍රවේශය", en: "LL.B Entrance (OUSL)", year: 2026,
    sub: "Theory & Paper Class",
    lecturers: [["rukman", SUBJECT.iq]], open: true, seminar: null, firstMonthFree: false,
    extra: { si: "IQ · ඉංග්‍රීසි · සාමාන්‍ය දැනීම · භාෂා හැකියාව — රාත්‍රී 7.30–10.00", en: "IQ · English · General knowledge · Language skills — 7.30–10.00 pm" } },
  { code: "GT", si: "උපාධිධාරී ගුරු", en: "Graduate Teachers", year: 2026,
    sub: { si: "විවෘත තරග විභාගය", en: "Open competitive exam" },
    lecturers: [["rukman", SUBJECT.iq], ["sujeewa", SUBJECT.gk], ["ariyapala", SUBJECT.gkEdu]], open: false, seminar: null, firstMonthFree: true },
  { code: "GS", si: "ග්‍රාම නිලධාරී", en: "Grama Niladhari", year: 2026,
    sub: { si: "විවෘත තරග විභාගය", en: "Open competitive exam" },
    lecturers: [["rukman", SUBJECT.iq]], open: false, seminar: null },
  { code: "PG", si: "බන්ධනාගාර නියාමක", en: "Prison Guard", year: 2026,
    sub: { si: "පුරප්පාඩු 479 (පිරිමි 409 / කාන්තා 70)", en: "479 vacancies (409 male / 70 female)" },
    lecturers: [["rukman", SUBJECT.iq]], open: false, seminar: null,
    extra: { si: "වයස 18–30 · සා.පෙළ විෂය 6 (සම්මාන 2)", en: "Age 18–30 · 6 O/L subjects (2 credits)" } },
];

// Confirm each student's permission before publishing. Set ok: false to hide one.
export const RESULTS = [
  { year: "2022/2023", exam: "LL.B Entrance (OUSL)", name: { si: "උදිත සුරේෂ් ප්‍රනාන්දු", en: "Uditha Suresh Fernando" },
    rank: "IQ - Island First", iq: 93, note: { si: "මුළු ලකුණු 284", en: "Total marks 284" }, ok: true },
  { year: "2022/2023", exam: { si: "ගොවිජන සංවර්ධන නිලධාරී", en: "Agrarian Development Officer" }, name: { si: "බී.කේ. සුජිත් මනෝහර", en: "B.K. Sujith Manohara" },
    rank: { si: "දිවයිනේ ප්‍රථමයා", en: "Island First" }, iq: 94, ok: true },
  { year: "2017/2018", exam: { si: "රාජ්‍ය කළමනාකරණ සහකාර", en: "Public Management Assistant" }, name: { si: "කේ.කේ.ජී. කෝසල නුවන්", en: "K.K.G. Kosala Nuwan" },
    rank: { si: "දිවයිනේ ප්‍රථමයා", en: "Island First" }, iq: 96, ok: true },
  { year: "2017/2018", exam: { si: "කම්කරු නිලධාරී", en: "Labour Officer" }, name: { si: "එම්.එස්. සඳමාලි", en: "M.S. Sandamali" },
    rank: { si: "දිවයිනේ ප්‍රථමයා", en: "Island First" }, iq: 90, ok: true },
];

const MONTHS = {
  si: ["ජන.", "පෙබ.", "මාර්.", "අප්‍රේ.", "මැයි", "ජූනි", "ජූලි", "අගෝ.", "සැප්.", "ඔක්.", "නොවැ.", "දෙසැ."],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const DAYS = {
  si: ["ඉරිදා", "සඳුදා", "අඟහරුවාදා", "බදාදා", "බ්‍රහස්පතින්දා", "සිකුරාදා", "සෙනසුරාදා"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
// { date: "2027-01-10", time: "19:30" } -> si: { month: "ජන.", day: "10", weekday: "ඉරිදා", time: "රාත්‍රී 7.30" }
//                                        en: { month: "Jan", day: "10", weekday: "Sunday", time: "7.30 pm" }
export function formatDate(s, lang = "si") {
  if (!s?.date) return null;
  const d = new Date(s.date + "T00:00:00");
  let [h, m] = (s.time || "19:30").split(":").map(Number);
  const hm = `${h % 12 || 12}.${String(m).padStart(2, "0")}`;
  const time = lang === "en"
    ? `${hm} ${h < 12 ? "am" : "pm"}`
    : `${h < 12 ? "උදේ" : h < 18 ? "දහවල්" : "රාත්‍රී"} ${hm}`;
  return { month: MONTHS[lang][d.getMonth()], day: String(d.getDate()).padStart(2, "0"), weekday: DAYS[lang][d.getDay()], time };
}
