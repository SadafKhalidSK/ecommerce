// src/context/CartContext.tsx
"use client";
import React, { createContext, useContext, useState } from "react";

type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;         // ✅ ab add kiya
  size?: string | null;   // ✅ ab add kiya
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, options?: { size?: string | null; removeAll?: boolean }) => void;
  clearCart: () => void;
  increaseQuantity: (id: string, size?: string | null) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // ✅ Add to Cart
  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find(
        (p) => p.id === item.id && p.size === item.size
      );
      if (existing) {
        return prev.map((p) =>
          p.id === item.id && p.size === item.size
            ? { ...p, quantity: p.quantity + 1 }
            : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // ✅ Remove
  const removeFromCart = (
    id: string,
    options?: { size?: string | null; removeAll?: boolean }
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id && item.size === options?.size
            ? options?.removeAll
              ? null
              : { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(Boolean) as CartItem[]
    );
  };

  // ✅ Clear all
  const clearCart = () => setCart([]);

  // ✅ Increase manually
  const increaseQuantity = (id: string, size?: string | null) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, increaseQuantity }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
