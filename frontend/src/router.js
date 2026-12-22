import { createRouter, createWebHistory } from "vue-router";
import Home from "./pages/Home.vue";
import Placeholder from "./pages/Placeholder.vue";

const L = window.rk_lms_path || "/lms";
// Pages still to be built point to the existing Frappe Learning page meanwhile.
const soon = (path, si, en, lms, step) => ({ path, component: Placeholder, meta: { si, en, lms, step } });

const routes = [
  { path: "/", component: Home, meta: { si: "මුල් පිටුව", en: "Dashboard" } },
  soon("/batches", "මගේ පන්ති", "My Batches", `${L}/batches`, 4),
  soon("/live", "සජීවී Zoom පන්ති", "Live Zoom Classes", `${L}`, 4),
  soon("/assignments", "පැවරුම්", "Assignments", `${L}/courses`, 4),
  soon("/quizzes", "ප්‍රශ්නාවලි", "Quizzes", `${L}/courses`, 4),
  soon("/results", "ප්‍රතිඵල", "Results", `${L}/courses`, 4),
  soon("/certificates", "සහතික", "Certificates", `${L}/certified-participants`, 4),
  soon("/notifications", "දැනුම්දීම්", "Notifications", `${L}/notifications`, 8),
  soon("/help", "උදව් සහ සහාය", "Help & Support", null, 8),
  soon("/settings", "සැකසුම්", "Settings", null, 8),
  { path: "/:pathMatch(.*)*", redirect: "/" },
];

export default createRouter({
  history: createWebHistory("/dashboard"),
  routes,
  scrollBehavior: () => ({ top: 0 }),
});
