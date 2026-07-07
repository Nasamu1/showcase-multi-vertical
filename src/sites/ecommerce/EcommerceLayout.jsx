import SiteLayout from "../../shared/components/SiteLayout.jsx";
import { CartProvider, useCart } from "./CartContext.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

function CartButton() {
  const { count, setOpen } = useCart();
  return (
    <button
      onClick={() => setOpen(true)}
      className="relative rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold text-ink-100 transition hover:border-[color:var(--accent)]"
    >
      Cart
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-shop-500 px-1 text-xs font-bold text-ink-950">
          {count}
        </span>
      )}
    </button>
  );
}

/** Route shell for the storefront vertical — amber accent, with scoped cart state. */
export default function EcommerceLayout() {
  return (
    <CartProvider>
      <SiteLayout
        accent="#fbbf24"
        brand="Kesho"
        icon="◈"
        homePath="/ecommerce"
        links={[
          { label: "Categories", href: "/ecommerce#categories" },
          { label: "Shop all", href: "/ecommerce#products" },
        ]}
        cta={<CartButton />}
        footerTagline="Better everyday gear, delivered tomorrow."
      />
      <CartDrawer />
    </CartProvider>
  );
}
