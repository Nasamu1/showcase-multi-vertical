import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GlowButton from "../../../shared/reactbits/GlowButton.jsx";
import { useToast } from "../../../shared/components/Toast.jsx";
import { submitToWebhook } from "../../../shared/lib/webhook.js";
import { useCart } from "../CartContext.jsx";
import { formatUSD } from "../data.js";

/**
 * Slide-in glass cart drawer with an inline checkout step.
 * Intended n8n workflow: Webhook (/ecommerce-order) → Google Sheets (append
 * order row) → Gmail (send order confirmation + receipt to the customer)
 * → WhatsApp Cloud API (ping fulfilment with the pick list).
 */
export default function CartDrawer() {
  const { items, count, subtotal, updateQty, clear, open, setOpen } = useCart();
  const toast = useToast();
  const [view, setView] = useState("cart"); // "cart" | "checkout"
  const [loading, setLoading] = useState(false);
  const emptyForm = { name: "", email: "", phone: "", address: "", city: "", state: "", zip: "", paymentMethod: "Credit card" };
  const [form, setForm] = useState(emptyForm);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const close = () => {
    setOpen(false);
    setView("cart");
  };

  const placeOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitToWebhook("/ecommerce-order", {
        ...form,
        // Kept flat for easy Google Sheets column mapping in n8n
        itemsSummary: items.map((i) => `${i.qty}× ${i.name} (${i.variant})`).join("; "),
        itemCount: count,
        total: subtotal,
        currency: "USD",
      });
      toast("Order placed! A confirmation is on its way to your inbox.");
      clear();
      setForm(emptyForm);
      close();
    } catch {
      toast("Could not place the order — please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div style={{ "--accent": "#fbbf24" }} className="fixed inset-0 z-[80]">
          <motion.button
            aria-label="Close cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 h-full w-full bg-ink-950/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="glass-strong absolute right-0 top-0 flex h-full w-full max-w-md flex-col !rounded-none border-l border-white/10 sm:!rounded-l-3xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <h3 className="font-display text-xl font-bold">
                {view === "cart" ? `Your cart (${count})` : "Checkout"}
              </h3>
              <button onClick={close} className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-ink-200 hover:text-ink-100" aria-label="Close">
                ✕
              </button>
            </div>

            {view === "cart" ? (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-5">
                  {items.length === 0 ? (
                    <p className="mt-10 text-center text-sm text-ink-300">Your cart is empty — go find something good.</p>
                  ) : (
                    <ul className="space-y-4">
                      {items.map((i) => (
                        <li key={i.key} className="glass flex gap-4 p-3">
                          <img src={i.img} alt={i.name} className="h-16 w-16 rounded-xl object-cover" />
                          <div className="flex-1">
                            <p className="text-sm font-semibold">{i.name}</p>
                            <p className="text-xs text-ink-300">{i.variant}</p>
                            <p className="mt-1 text-sm font-semibold text-shop-400">{formatUSD(i.price)}</p>
                          </div>
                          <div className="flex flex-col items-end justify-between">
                            <div className="flex items-center gap-2">
                              <button onClick={() => updateQty(i.key, -1)} className="h-7 w-7 rounded-md border border-white/10 text-sm hover:bg-white/5" aria-label="Decrease">−</button>
                              <span className="w-5 text-center text-sm font-semibold">{i.qty}</span>
                              <button onClick={() => updateQty(i.key, 1)} className="h-7 w-7 rounded-md border border-white/10 text-sm hover:bg-white/5" aria-label="Increase">+</button>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="border-t border-white/10 px-6 py-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-ink-300">Subtotal</span>
                    <span className="font-display text-lg font-bold">{formatUSD(subtotal)}</span>
                  </div>
                  <GlowButton
                    disabled={items.length === 0}
                    onClick={() => setView("checkout")}
                    className="mt-4 w-full"
                  >
                    Continue to checkout →
                  </GlowButton>
                </div>
              </>
            ) : (
              <form onSubmit={placeOrder} className="flex flex-1 flex-col overflow-y-auto">
                <div className="flex-1 space-y-4 px-6 py-5">
                  <div>
                    <label className="label-sm" htmlFor="co-name">Full name</label>
                    <input id="co-name" required value={form.name} onChange={set("name")} className="input-glass" placeholder="Jordan Blake" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label-sm" htmlFor="co-email">Email</label>
                      <input id="co-email" type="email" required value={form.email} onChange={set("email")} className="input-glass" placeholder="jordan@example.com" />
                    </div>
                    <div>
                      <label className="label-sm" htmlFor="co-phone">Phone</label>
                      <input id="co-phone" required value={form.phone} onChange={set("phone")} className="input-glass" placeholder="(512) 555-0148" />
                    </div>
                  </div>
                  <div>
                    <label className="label-sm" htmlFor="co-address">Street address</label>
                    <input id="co-address" required value={form.address} onChange={set("address")} className="input-glass" placeholder="1200 Congress Ave, Apt 4B" />
                  </div>
                  <div className="grid grid-cols-[1.4fr_0.6fr_1fr] gap-4">
                    <div>
                      <label className="label-sm" htmlFor="co-city">City</label>
                      <input id="co-city" required value={form.city} onChange={set("city")} className="input-glass" placeholder="Austin" />
                    </div>
                    <div>
                      <label className="label-sm" htmlFor="co-state">State</label>
                      <input id="co-state" required maxLength={2} value={form.state} onChange={set("state")} className="input-glass uppercase" placeholder="TX" />
                    </div>
                    <div>
                      <label className="label-sm" htmlFor="co-zip">ZIP code</label>
                      <input id="co-zip" required inputMode="numeric" pattern="\d{5}(-\d{4})?" value={form.zip} onChange={set("zip")} className="input-glass" placeholder="78701" />
                    </div>
                  </div>
                  <div>
                    <label className="label-sm" htmlFor="co-pay">Payment method</label>
                    <select id="co-pay" value={form.paymentMethod} onChange={set("paymentMethod")} className="input-glass">
                      {["Credit card", "PayPal", "Apple Pay"].map((p) => (
                        <option key={p} value={p} className="bg-ink-900">{p}</option>
                      ))}
                    </select>
                  </div>
                  <div className="glass p-4 text-sm">
                    <p className="text-ink-300">{count} item{count !== 1 ? "s" : ""}</p>
                    <p className="mt-1 font-display text-xl font-bold">{formatUSD(subtotal)}</p>
                  </div>
                </div>
                <div className="border-t border-white/10 px-6 py-5">
                  <GlowButton type="submit" disabled={loading} className="w-full">
                    {loading ? "Placing order…" : `Place order — ${formatUSD(subtotal)}`}
                  </GlowButton>
                  <button type="button" onClick={() => setView("cart")} className="mt-3 w-full text-center text-sm font-semibold text-ink-300 hover:text-ink-100">
                    ← Back to cart
                  </button>
                </div>
              </form>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
