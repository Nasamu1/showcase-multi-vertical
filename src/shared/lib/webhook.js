/**
 * Shared n8n webhook helper used by every form in the app.
 *
 * All forms POST flat JSON to `${VITE_N8N_WEBHOOK_URL}<path>`, where <path> is a
 * per-form suffix (e.g. "/real-estate-viewing"). When the env var is unset the
 * request goes to the dev-only mock endpoint served by vite.config.js, so the
 * full loading → success/error flow still fires locally.
 */
const BASE_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || "/mock-n8n";

export async function submitToWebhook(path, payload) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      form: path.replace(/^\//, ""),
      submittedAt: new Date().toISOString(),
    }),
  });
  if (!res.ok) throw new Error(`Webhook responded with ${res.status}`);
  return res.json().catch(() => ({}));
}
