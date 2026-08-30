"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { CartItem, Product, ProductVariant } from "@/types";
import {
  getStoredCart,
  saveCart,
  calculateCartSummary,
} from "@/lib/store";

interface CartContextType {
  cart: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (
    product: Product,
    options: {
      variant?: ProductVariant;
      size: string;
      color: string;
      customizationText?: string;
      quantity?: number;
    }
  ) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  summary: ReturnType<typeof calculateCartSummary>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCart(getStoredCart());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) {
      saveCart(cart);
    }
  }, [cart, mounted]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addToCart = (
    product: Product,
    options: {
      variant?: ProductVariant;
      size: string;
      color: string;
      customizationText?: string;
      quantity?: number;
    }
  ) => {
    const qty = options.quantity || 1;
    const unitPrice =
      product.price + (options.variant?.priceOffset || 0);

    const newItemId = `${product.id}-${options.size}-${options.color}-${
      options.customizationText || ""
    }`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === newItemId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += qty;
        return updated;
      }
      const newItem: CartItem = {
        id: newItemId,
        productId: product.id,
        product,
        selectedVariant: options.variant,
        selectedSize: options.size,
        selectedColor: options.color,
        customizationText: options.customizationText,
        quantity: qty,
        unitPrice,
      };
      return [...prev, newItem];
    });

    setIsOpen(true);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const summary = calculateCartSummary(cart);

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        summary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
