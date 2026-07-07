import { useState } from "react";
import GlassCard from "../../../shared/components/GlassCard.jsx";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import { useToast } from "../../../shared/components/Toast.jsx";
import { submitToWebhook } from "../../../shared/lib/webhook.js";
import { books } from "../data.js";

/**
 * "Notify me" restock / release waitlist form.
 * Intended n8n workflow: Webhook (/bookstore-restock-alert) → Google Sheets
 * (append to the waitlist tab, keyed by book) → Gmail (send "you're on the
 * list" email) → WhatsApp Cloud API (notify the shop manager to reorder).
 */
export default function NotifyForm({ defaultBookId = "", compact = false }) {
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", bookId: defaultBookId });

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const book = books.find((b) => b.id === form.bookId);
    try {
      await submitToWebhook("/bookstore-restock-alert", {
        ...form,
        bookTitle: book ? book.title : form.bookId,
        bookAuthor: book ? book.author : "",
      });
      toast("You're on the list — we'll email you the moment it lands.");
      setForm({ name: "", email: "", bookId: defaultBookId });
    } catch {
      toast("Couldn't join the waitlist — please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className={compact ? "p-6" : "p-6 sm:p-8"}>
      <h3 className="font-display text-2xl font-bold">Notify me</h3>
      <p className="mt-1 text-sm text-ink-300">
        Join the waitlist and we'll email the moment your book is back on the shelf.
      </p>
      <form onSubmit={onSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label-sm" htmlFor="nf-name">Name</label>
            <input id="nf-name" required value={form.name} onChange={set("name")} className="input-glass" placeholder="Jordan Reed" />
          </div>
          <div>
            <label className="label-sm" htmlFor="nf-email">Email</label>
            <input id="nf-email" type="email" required value={form.email} onChange={set("email")} className="input-glass" placeholder="jordan@example.com" />
          </div>
        </div>
        <div>
          <label className="label-sm" htmlFor="nf-book">Which book?</label>
          <select id="nf-book" required value={form.bookId} onChange={set("bookId")} className="input-glass">
            <option value="" disabled>Choose a title…</option>
            {books.map((b) => (
              <option key={b.id} value={b.id} className="bg-ink-900">
                {b.title} — {b.author}{b.inStock ? "" : " (out of stock)"}
              </option>
            ))}
          </select>
        </div>
        <GlowButton type="submit" disabled={loading} className="w-full sm:w-auto">
          {loading ? "Joining…" : "Join the waitlist"}
        </GlowButton>
      </form>
    </GlassCard>
  );
}
