// Sidebar items. "roles" controls who sees each item; the server decides the role.
// Items with "href" open existing Frappe Learning pages; items with "to" are dashboard pages.
import {
  LayoutDashboard, Users, BookOpen, Video, ClipboardList, CircleHelp, Trophy, Award, Bell,
  LifeBuoy, Settings, GraduationCap, BarChart3, Layers, FileCheck2, ShieldCheck,
} from "lucide-vue-next";

const ALL = ["student", "instructor", "admin"];
const L = window.rk_lms_path || "/lms";

export const NAV = [
  { group: { si: "ප්‍රධාන", en: "Main" }, items: [
    { to: "/", icon: LayoutDashboard, si: "මුල් පිටුව", en: "Dashboard", roles: ALL },
    { to: "/notifications", icon: Bell, si: "දැනුම්දීම්", en: "Notifications", roles: ALL, badge: "unread" },
  ]},
  { group: { si: "ඉගෙනීම", en: "Learning" }, items: [
    { to: "/batches", icon: Layers, si: "මගේ පන්ති", en: "My Batches", roles: ["student"] },
    { href: `${L}/courses`, icon: BookOpen, si: "පාඩම් මාලා", en: "Courses", roles: ["student"] },
    { to: "/live", icon: Video, si: "සජීවී Zoom පන්ති", en: "Live Zoom Classes", roles: ["student"] },
    { to: "/assignments", icon: ClipboardList, si: "පැවරුම්", en: "Assignments", roles: ["student"] },
    { to: "/quizzes", icon: CircleHelp, si: "ප්‍රශ්නාවලි", en: "Quizzes", roles: ["student"] },
    { to: "/results", icon: Trophy, si: "ප්‍රතිඵල", en: "Results", roles: ["student"] },
    { to: "/certificates", icon: Award, si: "සහතික", en: "Certificates", roles: ["student"] },
  ]},
  { group: { si: "ඉගැන්වීම", en: "Teaching" }, items: [
    { to: "/batches", icon: Layers, si: "මට පැවරූ පන්ති", en: "Assigned Batches", roles: ["instructor"] },
    { to: "/live", icon: Video, si: "සජීවී Zoom පන්ති", en: "Live Zoom Classes", roles: ["instructor", "admin"] },
    { href: `${L}/courses`, icon: BookOpen, si: "පාඩම් සහ ද්‍රව්‍ය", en: "Courses & Lessons", roles: ["instructor"] },
    { href: `${L}/assignments`, icon: ClipboardList, si: "පැවරුම්", en: "Assignments", roles: ["instructor"] },
    { href: `${L}/quizzes`, icon: CircleHelp, si: "ප්‍රශ්නාවලි", en: "Quizzes", roles: ["instructor"] },
    { href: `${L}/assignment-submissions`, icon: FileCheck2, si: "ශිෂ්‍ය පිළිතුරු", en: "Submissions", roles: ["instructor"] },
  ]},
  { group: { si: "කළමනාකරණය", en: "Management" }, items: [
    { to: "/batches", icon: Layers, si: "පන්ති කළමනාකරණය", en: "Manage Batches", roles: ["admin"] },
    { href: "/desk/lms-batch-enrollment", icon: Users, si: "ශිෂ්‍යයින්", en: "Students", roles: ["admin"] },
    { href: "/desk/user?role=Course%20Creator", icon: GraduationCap, si: "කථිකාචාර්යවරු", en: "Instructors", roles: ["admin"] },
    { href: `${L}/courses`, icon: BookOpen, si: "පාඩම් මාලා", en: "Courses", roles: ["admin"] },
    { href: `${L}/assignments`, icon: ClipboardList, si: "පැවරුම්", en: "Assignments", roles: ["admin"] },
    { href: `${L}/quizzes`, icon: CircleHelp, si: "ප්‍රශ්නාවලි", en: "Quizzes", roles: ["admin"] },
    { href: `${L}/statistics`, icon: BarChart3, si: "සංඛ්‍යාලේඛන", en: "Statistics", roles: ["admin"] },
    { href: "/desk", icon: ShieldCheck, si: "Admin Desk", en: "Desk", roles: ["admin"] },
  ]},
  { group: { si: "සහාය", en: "Support" }, items: [
    { to: "/help", icon: LifeBuoy, si: "උදව් සහ සහාය", en: "Help & Support", roles: ALL },
    { to: "/settings", icon: Settings, si: "සැකසුම්", en: "Settings", roles: ALL },
  ]},
];

export function navFor(role) {
  return NAV.map((g) => ({ ...g, items: g.items.filter((i) => i.roles.includes(role)) })).filter((g) => g.items.length);
}
