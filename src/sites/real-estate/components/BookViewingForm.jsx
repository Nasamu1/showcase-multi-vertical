import { useState } from "react";
import GlassCard from "../../../shared/components/GlassCard.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import { useToast } from "../../../shared/components/Toast.jsx";
import { submitToWebhook } from "../../../shared/lib/webhook.js";
import { listings } from "../data.js";

/**
 * Book a Viewing form.
 * Intended n8n workflow: Webhook (/real-estate-viewing) → Google Sheets
 * (append viewing request row) → Gmail (send confirmation to the client)
 * → WhatsApp Cloud API (notify the listing agent of the new viewing).
 */
export default function BookViewingForm({ defaultPropertyId = "" }) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    propertyId: defaultPropertyId,
    date: "",
    message: "",
  });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const property = listings.find((l) => l.id === form.propertyId);
    try {
      await submitToWebhook("/real-estate-viewing", {
        ...form,
        propertyTitle: property ? property.title : form.propertyId,
      });
      toast("Viewing request sent — our agent will confirm shortly.");
      setForm({ name: "", email: "", phone: "", propertyId: defaultPropertyId, date: "", message: "" });
    } catch {
      toast("Could not send your request. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="p-6 sm:p-8">
      <h3 className="font-display text-2xl font-bold">Book a viewing</h3>
      <p className="mt-1 text-sm text-ink-300">Pick a property and a date — we'll handle the rest.</p>
      <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label-sm" htmlFor="rv-name">Full name</label>
          <input id="rv-name" required value={form.name} onChange={set("name")} className="input-glass" placeholder="Jane Carter" />
        </div>
        <div>
          <label className="label-sm" htmlFor="rv-email">Email</label>
          <input id="rv-email" type="email" required value={form.email} onChange={set("email")} className="input-glass" placeholder="jane@example.com" />
        </div>
        <div>
          <label className="label-sm" htmlFor="rv-phone">Phone</label>
          <input id="rv-phone" required value={form.phone} onChange={set("phone")} className="input-glass" placeholder="(512) 555-0134" />
        </div>
        <div>
          <label className="label-sm" htmlFor="rv-date">Preferred date</label>
          <input id="rv-date" type="date" required value={form.date} onChange={set("date")} className="input-glass" />
        </div>
        <div className="sm:col-span-2">
          <label className="label-sm" htmlFor="rv-property">Property</label>
          <select id="rv-property" required value={form.propertyId} onChange={set("propertyId")} className="input-glass">
            <option value="" disabled>Select a property…</option>
            {listings.map((l) => (
              <option key={l.id} value={l.id} className="bg-ink-900">
                {l.title} — {l.location}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="label-sm" htmlFor="rv-message">Anything we should know?</label>
          <textarea id="rv-message" rows={3} value={form.message} onChange={set("message")} className="input-glass" placeholder="Timing, financing, questions…" />
        </div>
        <div className="sm:col-span-2">
          <GlowButton type="submit" disabled={loading} className="w-full sm:w-auto">
            {loading ? "Sending…" : "Request viewing"}
          </GlowButton>
        </div>
      </form>
    </GlassCard>
  );
}
