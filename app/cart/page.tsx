"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, CheckCircle2, Minus, Plus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { supabase, formatMYR } from "@/lib/supabaseClient";
import { WHATSAPP_URL } from "@/app/components/Navbar";
import { getProductIcon } from "@/lib/productIcons";

export default function CartPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const { items, loading, totalCents, updateQuantity, removeItem, clearCart } =
    useCart();

  const [name, setName] = useState(profile?.full_name ?? "");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderDone, setOrderDone] = useState<string | null>(null);

  if (authLoading) return null;

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 py-16 text-center">
        <ShoppingCart className="h-10 w-10 text-text-muted" strokeWidth={1.5} />
        <h1 className="mt-4 text-2xl font-medium text-text-primary">Troli anda</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Log masuk dulu untuk tengok & uruskan troli anda.
        </p>
        <Link
          href="/sign-in?next=/cart"
          className="mt-6 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
        >
          Log masuk
        </Link>
      </div>
    );
  }

  if (orderDone) {
    const waText = encodeURIComponent(
      `Hai Eat Sambel! Saya baru buat order (No. Order: ${orderDone.slice(0, 8)}). Boleh bantu sahkan pembayaran & penghantaran?`
    );
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 py-16 text-center">
        <CheckCircle2 className="h-10 w-10 text-accent" strokeWidth={1.5} />
        <h1 className="mt-4 text-2xl font-medium text-text-primary">Order diterima</h1>
        <p className="mt-2 text-sm text-text-secondary">
          No. order: <span className="font-mono tabular-nums">{orderDone.slice(0, 8)}</span>
          <br />
          Kami akan hubungi anda untuk sahkan pembayaran & penghantaran.
        </p>
        <a
          href={`${WHATSAPP_URL}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
        >
          Hubungi via WhatsApp
        </a>
        <Link href="/" className="mt-4 text-sm text-text-secondary underline">
          Balik ke laman utama
        </Link>
      </div>
    );
  }

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;
    setError(null);
    setSubmitting(true);

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: user!.id,
        customer_name: name,
        customer_phone: phone,
        customer_address: address,
        notes,
        total_cents: totalCents,
        status: "pending",
      })
      .select()
      .single();

    if (orderError || !order) {
      setError(orderError?.message ?? "Gagal buat order. Cuba lagi.");
      setSubmitting(false);
      return;
    }

    const orderItems = items.map((i) => ({
      order_id: order.id,
      product_id: i.product_id,
      product_name: i.product?.name ?? "Produk",
      unit_price_cents: i.product?.price_cents ?? 0,
      quantity: i.quantity,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      setError(itemsError.message);
      setSubmitting(false);
      return;
    }

    await clearCart();
    setSubmitting(false);
    setOrderDone(order.id);
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-2xl font-medium text-text-primary">Troli anda</h1>

      {loading ? (
        <p className="mt-8 text-sm text-text-muted">Memuatkan...</p>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-hairline bg-card p-8 text-center">
          <p className="text-text-secondary">Troli anda kosong.</p>
          <Link
            href="/#produk"
            className="mt-4 inline-block rounded-lg bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
          >
            Tengok produk
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-3">
            {items.map((item) => {
              const Icon = getProductIcon(item.product?.slug ?? "");
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 rounded-2xl border border-hairline bg-card p-4"
                >
                  <Icon className="h-[18px] w-[18px] shrink-0 text-text-secondary" strokeWidth={1.5} />
                  <div className="flex-1">
                    <p className="font-medium text-text-primary">{item.product?.name}</p>
                    <p className="text-sm tabular-nums text-text-secondary">
                      {formatMYR(item.product?.price_cents ?? 0)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-hairline text-text-secondary transition-colors hover:bg-raised"
                      aria-label="Kurangkan kuantiti"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                    <span className="w-6 text-center tabular-nums text-text-primary">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-hairline text-text-secondary transition-colors hover:bg-raised"
                      aria-label="Tambah kuantiti"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-sm text-text-muted transition-colors hover:text-accent-ink"
                  >
                    Buang
                  </button>
                </div>
              );
            })}

            <div className="flex items-center justify-between rounded-2xl border border-hairline bg-raised p-4">
              <span className="font-medium text-text-primary">Jumlah</span>
              <span className="text-lg font-medium tabular-nums text-accent">
                {formatMYR(totalCents)}
              </span>
            </div>
          </div>

          <form
            onSubmit={handleCheckout}
            className="space-y-4 rounded-2xl border border-hairline bg-card p-6"
          >
            <h2 className="font-medium text-text-primary">Maklumat penghantaran</h2>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Nama</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">No. telefon</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01X-XXXXXXX"
                className="w-full rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">Alamat</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm text-text-secondary">
                Nota (opsyenal)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-raised px-3 py-2 text-sm text-accent-ink">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-accent py-3 text-sm font-medium text-white transition-colors hover:bg-accent-ink disabled:opacity-60"
            >
              {submitting ? "Menghantar..." : `Hantar order — ${formatMYR(totalCents)}`}
            </button>
            <p className="text-center text-xs text-text-muted">
              Pembayaran disahkan secara manual via WhatsApp lepas order dihantar.
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
