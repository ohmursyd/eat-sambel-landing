"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { supabase, CartItem } from "@/lib/supabaseClient";
import { useAuth } from "./AuthContext";

type CartContextType = {
  items: CartItem[];
  loading: boolean;
  totalCount: number;
  totalCents: number;
  refresh: () => Promise<void>;
  addToCart: (productId: string, qty?: number) => Promise<{ error: string | null }>;
  updateQuantity: (itemId: string, qty: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    setLoading(true);
    const { data } = await supabase
      .from("cart_items")
      .select("*, product:products(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true });
    setItems((data as CartItem[]) ?? []);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function addToCart(productId: string, qty: number = 1) {
    if (!user) return { error: "not_signed_in" };
    const existing = items.find((i) => i.product_id === productId);
    if (existing) {
      const { error } = await supabase
        .from("cart_items")
        .update({ quantity: existing.quantity + qty })
        .eq("id", existing.id);
      if (error) return { error: error.message };
    } else {
      const { error } = await supabase
        .from("cart_items")
        .insert({ user_id: user.id, product_id: productId, quantity: qty });
      if (error) return { error: error.message };
    }
    await refresh();
    return { error: null };
  }

  async function updateQuantity(itemId: string, qty: number) {
    if (qty <= 0) {
      await removeItem(itemId);
      return;
    }
    await supabase.from("cart_items").update({ quantity: qty }).eq("id", itemId);
    await refresh();
  }

  async function removeItem(itemId: string) {
    await supabase.from("cart_items").delete().eq("id", itemId);
    await refresh();
  }

  async function clearCart() {
    if (!user) return;
    await supabase.from("cart_items").delete().eq("user_id", user.id);
    await refresh();
  }

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalCents = items.reduce(
    (sum, i) => sum + i.quantity * (i.product?.price_cents ?? 0),
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        totalCount,
        totalCents,
        refresh,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
