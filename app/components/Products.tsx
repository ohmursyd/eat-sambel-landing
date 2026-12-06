"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase, Product, formatMYR } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState<string | null>(null);
  const { user } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });
      setProducts((data as Product[]) ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function handleAdd(productId: string) {
    if (!user) {
      window.location.href = "/sign-in?next=/#produk";
      return;
    }
    const { error } = await addToCart(productId, 1);
    if (!error) {
      setAddedId(productId);
      setTimeout(() => setAddedId((v) => (v === productId ? null : v)), 1500);
    }
  }

  return (
    <section
      id="produk"
      className="bg-gradient-to-b from-orange-50 to-[var(--background)] px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-red-600">
            Produk Kami
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Pilih Sambal Ikut Citarasa Anda
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[var(--foreground)]/70">
            Semua varian dimasak fresh mengikut tempahan batch. Tambah ke
            troli dan checkout terus di sini.
          </p>
        </div>

        {loading ? (
          <p className="mt-12 text-center text-sm text-[var(--foreground)]/50">
            Memuatkan produk...
          </p>
        ) : products.length === 0 ? (
          <p className="mt-12 text-center text-sm text-[var(--foreground)]/50">
            Tiada produk tersedia sekarang. Sila semak semula sebentar lagi.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <div
                key={p.id}
                className="group flex flex-col rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-4xl">{p.emoji}</span>
                  {p.tag && (
                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                      {p.tag}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 font-semibold">{p.name}</h3>
                <p className="mt-1 flex-1 text-sm text-[var(--foreground)]/60">
                  {p.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-red-700">
                    {formatMYR(p.price_cents)}
                  </span>
                  <button
                    onClick={() => handleAdd(p.id)}
                    disabled={p.stock <= 0}
                    className="rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    {p.stock <= 0
                      ? "Stok Kosong"
                      : addedId === p.id
                        ? "Ditambah ✓"
                        : "Tambah ke Troli"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!user && products.length > 0 && (
          <p className="mt-6 text-center text-sm text-[var(--foreground)]/50">
            <Link href="/sign-in" className="font-semibold text-red-600 underline">
              Log masuk
            </Link>{" "}
            untuk tambah produk ke troli dan buat order.
          </p>
        )}
      </div>
    </section>
  );
}
