import React, { createContext, useContext, useMemo, useState } from "react";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

export type CartItem = {
  product: Product;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  increaseQty: (productId: number) => void;
  decreaseQty: (productId: number) => void;
  getQty: (productId: number) => number;
  totalItems: number;
  totalPrice: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [itemsById, setItemsById] = useState<Record<number, CartItem>>({});

  const items = useMemo(() => Object.values(itemsById), [itemsById]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items],
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [items],
  );

  const getQty = (productId: number) => itemsById[productId]?.qty ?? 0;

  const addToCart = (product: Product) => {
    setItemsById((prev) => {
      const existing = prev[product.id];
      return {
        ...prev,
        [product.id]: {
          product,
          qty: existing ? existing.qty + 1 : 1,
        },
      };
    });
  };

  const removeFromCart = (productId: number) => {
    setItemsById((prev) => {
      if (!prev[productId]) {
        return prev;
      }
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const increaseQty = (productId: number) => {
    setItemsById((prev) => {
      const existing = prev[productId];
      if (!existing) {
        return prev;
      }
      return {
        ...prev,
        [productId]: {
          ...existing,
          qty: existing.qty + 1,
        },
      };
    });
  };

  const decreaseQty = (productId: number) => {
    setItemsById((prev) => {
      const existing = prev[productId];
      if (!existing) {
        return prev;
      }
      if (existing.qty <= 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return {
        ...prev,
        [productId]: {
          ...existing,
          qty: existing.qty - 1,
        },
      };
    });
  };

  const value: CartContextValue = {
    items,
    addToCart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    getQty,
    totalItems,
    totalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
