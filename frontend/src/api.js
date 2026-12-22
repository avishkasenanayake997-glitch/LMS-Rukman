// Calls a whitelisted Frappe method. Uses the logged-in session and CSRF token.
export async function call(method, args = {}, { get = false } = {}) {
  const url = `/api/method/${method}`;
  const opts = { credentials: "same-origin", headers: { Accept: "application/json", "X-Frappe-CSRF-Token": window.csrf_token } };
  let res;
  if (get) res = await fetch(`${url}?${new URLSearchParams(args)}`, opts);
  else res = await fetch(url, { ...opts, method: "POST", headers: { ...opts.headers, "Content-Type": "application/json" }, body: JSON.stringify(args) });
  if (res.status === 401 || res.status === 403) {
    window.location.href = "/login?redirect-to=" + encodeURIComponent(location.pathname);
    throw new Error("Not logged in");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data._server_messages || data.exception || res.statusText);
  return data.message;
}

export async function logout() {
  try { await call("logout"); } finally { window.location.href = "/login"; }
}
