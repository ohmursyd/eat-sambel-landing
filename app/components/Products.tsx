"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { supabase, Product, formatMYR } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import SpiceLevel, { spiceLevelFor } from "./SpiceLevel";
import { getProductIcon } from "@/lib/productIcons";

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
    <section id="produk" className="bg-background px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <h2 className="text-3xl font-medium text-text-primary sm:text-4xl">
            Pilih sambal ikut citarasa anda
          </h2>
          <p className="mt-3 text-text-secondary">
            Semua varian dimasak fresh mengikut tempahan batch. Tambah ke
            troli dan checkout terus di sini.
          </p>
        </div>

        {loading ? (
          <p className="mt-12 text-sm text-text-muted">Memuatkan produk...</p>
        ) : products.length === 0 ? (
          <p className="mt-12 text-sm text-text-muted">
            Tiada produk tersedia sekarang. Sila semak semula sebentar lagi.
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => {
              const Icon = getProductIcon(p.slug);
              return (
                <div
                  key={p.id}
                  className="flex flex-col rounded-2xl border border-hairline bg-card p-5"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-[18px] w-[18px] text-text-secondary" strokeWidth={1.5} />
                    <SpiceLevel level={spiceLevelFor(p.slug, p.name)} />
                  </div>
                  <h3 className="mt-4 font-medium text-text-primary">{p.name}</h3>
                  {p.tag && (
                    <p className="mt-0.5 text-xs text-text-muted">{p.tag}</p>
                  )}
                  <p className="mt-2 flex-1 text-sm leading-6 text-text-secondary">
                    {p.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-medium tabular-nums text-accent">
                      {formatMYR(p.price_cents)}
                    </span>
                    <button
                      onClick={() => handleAdd(p.id)}
                      disabled={p.stock <= 0}
                      className="flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-ink disabled:cursor-not-allowed disabled:bg-raised disabled:text-text-muted"
                    >
                      {p.stock <= 0 ? (
                        "Stok kosong"
                      ) : addedId === p.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          Ditambah
                        </>
                      ) : (
                        "Tambah ke troli"
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!user && products.length > 0 && (
          <p className="mt-6 text-sm text-text-muted">
            <Link href="/sign-in" className="font-medium text-accent">
              Log masuk
            </Link>{" "}
            untuk tambah produk ke troli dan buat order.
          </p>
        )}
      </div>
    </section>
  );
}
