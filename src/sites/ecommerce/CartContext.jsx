import { createContext, useCallback, useContext, useMemo, useState } from "react";

/**
 * Cart state scoped to the e-commerce vertical (not shared app-wide, so the
 * vertical can be lifted out as a standalone store later).
 */
const CartContext = createContext(null);

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);

  const addItem = useCallback((product, variant) => {
    setItems((prev) => {
      const key = `${product.id}::${variant}`;
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { key, id: product.id, name: product.name, variant, price: product.price, img: product.img, qty: 1 }];
    });
    setOpen(true);
  }, []);

  const updateQty = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0);
    return { items, count, subtotal, addItem, updateQty, clear, open, setOpen };
  }, [items, open, addItem, updateQty, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
