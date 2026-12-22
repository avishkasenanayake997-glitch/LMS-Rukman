import { reactive } from "vue";
import { call } from "./api.js";

export const state = reactive({ user: null, role: "student", unread: 0, ready: false, error: null });

export async function loadBoot() {
  try {
    Object.assign(state, await call("rukman_classes.api.get_boot", {}, { get: true }), { ready: true });
  } catch (e) {
    state.error = String(e.message || e);
  }
}

let timer;
export function pollUnread() {
  clearInterval(timer);
  timer = setInterval(async () => {
    if (document.hidden) return;
    try { state.unread = await call("rukman_classes.api.get_unread_count", {}, { get: true }); } catch {}
  }, 60000);
}

export const ROLE_LABEL = {
  admin: { si: "පරිපාලක", en: "Administrator" },
  instructor: { si: "කථිකාචාර්ය", en: "Instructor" },
  student: { si: "ශිෂ්‍ය", en: "Student" },
};
