import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * Dev-only mock of the n8n webhook endpoint.
 * When VITE_N8N_WEBHOOK_URL is unset, forms POST to `/mock-n8n/<form-path>`.
 * This plugin accepts those POSTs, logs the payload, and returns 200 so the
 * full submit → loading → toast flow can be exercised without a live n8n.
 */
function mockN8nWebhook() {
  return {
    name: "mock-n8n-webhook",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url.startsWith("/mock-n8n/") || req.method !== "POST") return next();
        let body = "";
        req.on("data", (chunk) => (body += chunk));
        req.on("end", () => {
          console.log(`[mock-n8n] POST ${req.url}`);
          console.log(`[mock-n8n] payload: ${body}`);
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ ok: true, received: JSON.parse(body || "{}") }));
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockN8nWebhook()],
});
