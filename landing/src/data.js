// All page content lives here. Edit this file to change batches, lecturers and results.

export const RUKMAN = {
  title: "නීතිඥ",
  name: "රුක්මන් පලිහපිටිය",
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
  rukman: { title: "නීතිඥ", name: "රුක්මන් පලිහපිටිය", subject: "බුද්ධි පරීක්ෂණය", photo: "/img/rukman.webp", quals: RUKMAN.quals },
  sujeewa: { title: "නීතිඥ", name: "සුජීව ඒකනායක", subject: "සාමාන්‍ය දැනීම", photo: "/img/sujeewa.webp",
    quals: ["B.A. (Sp) University of Peradeniya", "LL.B. Open University of Sri Lanka", "Notary Public and Commissioner for Oath", "Company Secretary"] },
  wijayanga: { title: "කථිකාචාර්ය", name: "විජයංග ලියනගේ", subject: "අවබෝධය", photo: "/img/wijayanga.webp",
    quals: ["B.A (Sp) Sinhala (1st Class) University of Peradeniya", "Former Assistant Lecturer, Department of Sinhala, University of Peradeniya"] },
  ariyapala: { title: "", name: "වී.එම්. ආරියපාල", subject: "සාමාන්‍ය දැනීම (අධ්‍යාපනය)", photo: "/img/ariyapala.webp",
    quals: ["B.A. (Geo) Sp. (J'pura)", "PGDE (Pera)", "M.Sc in Ed (UK)", "PGDEM (NIE)"] },
  chaminda: { title: "", name: "චමින්ද ඒකනායක", subject: "ශ්‍රී ලංකා පරිපාලන සේවය", photo: null, quals: [] },
};

// open: true  -> shown under "upcoming batches" with register buttons.
// seminar / start: fill in when known, e.g. { date: "2027-01-10", time: "19:30" }. null shows "ළඟදීම".
export const EXAMS = [
  { code: "SLAS", si: "ශ්‍රී ලංකා පරිපාලන සේවය III ශ්‍රේණිය", en: "Sri Lanka Administrative Service", sub: "විවෘත / සීමිත තරග විභාගය", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"], ["chaminda", "පරිපාලන සේවය"]], open: true, seminar: null, firstMonthFree: false, extra: "SLAS IQ Class ද පවතී" },
  { code: "CE", si: "පොදු තරග විභාගය", en: "Combined Services Exam", sub: "දීප ව්‍යාප්ත සේවා බඳවා ගැනීම", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"], ["wijayanga", "අවබෝධය"]], open: true, seminar: null, firstMonthFree: true, whatsapp: "0775 640 566" },
  { code: "IRD", si: "ශ්‍රී ලංකා දේශීය ආදායම් සේවය", en: "Inland Revenue Service", sub: "විවෘත තරග විභාගය", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"], ["sujeewa", "සාමාන්‍ය දැනීම"], ["wijayanga", "අවබෝධය"]], open: true, seminar: null, firstMonthFree: false },
  { code: "LLB", si: "විවෘත විශ්වවිද්‍යාලය නීති ප්‍රවේශය", en: "LL.B Entrance (OUSL)", sub: "Theory & Paper Class", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"]], open: true, seminar: null, firstMonthFree: false,
    extra: "IQ · ඉංග්‍රීසි · සාමාන්‍ය දැනීම · භාෂා හැකියාව — රාත්‍රී 7.30–10.00" },
  { code: "GT", si: "උපාධිධාරී ගුරු", en: "Graduate Teachers", sub: "විවෘත තරග විභාගය", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"], ["sujeewa", "සාමාන්‍ය දැනීම"], ["ariyapala", "සාමාන්‍ය දැනීම (අධ්‍යාපනය)"]], open: false, seminar: null, firstMonthFree: true },
  { code: "GS", si: "ග්‍රාම නිලධාරී", en: "Grama Niladhari", sub: "විවෘත තරග විභාගය", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"]], open: false, seminar: null },
  { code: "PG", si: "බන්ධනාගාර නියාමක", en: "Prison Guard", sub: "පුරප්පාඩු 479 (පිරිමි 409 / කාන්තා 70)", year: 2026,
    lecturers: [["rukman", "බුද්ධි පරීක්ෂණය"]], open: false, seminar: null, extra: "වයස 18–30 · සා.පෙළ විෂය 6 (සම්මාන 2)" },
];

// Confirm each student's permission before publishing. Set ok: false to hide one.
export const RESULTS = [
  { year: "2022/2023", exam: "LL.B Entrance (OUSL)", name: "උදිත සුරේෂ් ප්‍රනාන්දු", rank: "IQ - Island First", iq: 93, note: "මුළු ලකුණු 284", ok: true },
  { year: "2022/2023", exam: "ගොවිජන සංවර්ධන නිලධාරී", name: "බී.කේ. සුජිත් මනෝහර", rank: "දිවයිනේ ප්‍රථමයා", iq: 94, ok: true },
  { year: "2017/2018", exam: "රාජ්‍ය කළමනාකරණ සහකාර", name: "කේ.කේ.ජී. කෝසල නුවන්", rank: "දිවයිනේ ප්‍රථමයා", iq: 96, ok: true },
  { year: "2017/2018", exam: "කම්කරු නිලධාරී", name: "එම්.එස්. සඳමාලි", rank: "දිවයිනේ ප්‍රථමයා", iq: 90, ok: true },
];

const MONTHS = ["ජන.", "පෙබ.", "මාර්.", "අප්‍රේ.", "මැයි", "ජූනි", "ජූලි", "අගෝ.", "සැප්.", "ඔක්.", "නොවැ.", "දෙසැ."];
const DAYS = ["ඉරිදා", "සඳුදා", "අඟහරුවාදා", "බදාදා", "බ්‍රහස්පතින්දා", "සිකුරාදා", "සෙනසුරාදා"];
// { date: "2027-01-10", time: "19:30" } -> { month: "ජන.", day: "10", weekday: "ඉරිදා", time: "රාත්‍රී 7.30" }
export function siDate(s) {
  if (!s?.date) return null;
  const d = new Date(s.date + "T00:00:00");
  let [h, m] = (s.time || "19:30").split(":").map(Number);
  const part = h < 12 ? "උදේ" : h < 18 ? "දහවල්" : "රාත්‍රී";
  h = h % 12 || 12;
  return { month: MONTHS[d.getMonth()], day: String(d.getDate()).padStart(2, "0"), weekday: DAYS[d.getDay()], time: `${part} ${h}.${String(m).padStart(2, "0")}` };
}
