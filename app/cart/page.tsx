"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { supabase, formatMYR } from "@/lib/supabaseClient";
import { WHATSAPP_URL } from "@/app/components/Navbar";

export default function CartPage() {
  const { user, profile, loading: authLoading } = useAuth();
  const { items, loading, totalCents, updateQuantity, removeItem, clearCart } =
    useCart();
  const router = useRouter();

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
        <div className="text-5xl">🛒</div>
        <h1 className="mt-4 text-2xl font-bold">Troli Anda</h1>
        <p className="mt-2 text-sm text-[var(--foreground)]/60">
          Log masuk dulu untuk tengok & uruskan troli anda.
        </p>
        <Link
          href="/sign-in?next=/cart"
          className="mt-6 rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white"
        >
          Log Masuk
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
        <div className="text-5xl">✅</div>
        <h1 className="mt-4 text-2xl font-bold">Order Diterima!</h1>
        <p className="mt-2 text-sm text-[var(--foreground)]/60">
          No. Order: <span className="font-mono">{orderDone.slice(0, 8)}</span>
          <br />
          Kami akan hubungi anda untuk sahkan pembayaran & penghantaran.
        </p>
        <a
          href={`${WHATSAPP_URL}?text=${waText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white"
        >
          Hubungi via WhatsApp
        </a>
        <Link href="/" className="mt-4 text-sm text-[var(--foreground)]/60 underline">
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
      <h1 className="text-2xl font-bold">Troli Anda</h1>

      {loading ? (
        <p className="mt-8 text-sm text-[var(--foreground)]/50">Memuatkan...</p>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-black/5 bg-white p-8 text-center">
          <p className="text-[var(--foreground)]/60">Troli anda kosong.</p>
          <Link
            href="/#produk"
            className="mt-4 inline-block rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white"
          >
            Tengok Produk
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-2xl border border-black/5 bg-white p-4"
              >
                <span className="text-3xl">{item.product?.emoji}</span>
                <div className="flex-1">
                  <p className="font-semibold">{item.product?.name}</p>
                  <p className="text-sm text-[var(--foreground)]/60">
                    {formatMYR(item.product?.price_cents ?? 0)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="h-8 w-8 rounded-full border border-black/10 hover:bg-black/5"
                  >
                    −
                  </button>
                  <span className="w-6 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="h-8 w-8 rounded-full border border-black/10 hover:bg-black/5"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Buang
                </button>
              </div>
            ))}

            <div className="flex items-center justify-between rounded-2xl bg-red-50 p-4">
              <span className="font-semibold">Jumlah</span>
              <span className="text-lg font-bold text-red-700">
                {formatMYR(totalCents)}
              </span>
            </div>
          </div>

          <form
            onSubmit={handleCheckout}
            className="space-y-4 rounded-2xl border border-black/5 bg-white p-6"
          >
            <h2 className="font-semibold">Maklumat Penghantaran</h2>
            <div>
              <label className="mb-1 block text-sm font-medium">Nama</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-black/10 px-3 py-2 outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">No. Telefon</label>
              <input
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01X-XXXXXXX"
                className="w-full rounded-lg border border-black/10 px-3 py-2 outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">Alamat</label>
              <textarea
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-black/10 px-3 py-2 outline-none focus:border-red-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                Nota (opsyenal)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-black/10 px-3 py-2 outline-none focus:border-red-500"
              />
            </div>

            {error && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-60"
            >
              {submitting ? "Menghantar..." : `Hantar Order — ${formatMYR(totalCents)}`}
            </button>
            <p className="text-center text-xs text-[var(--foreground)]/40">
              Pembayaran disahkan secara manual via WhatsApp lepas order dihantar.
            </p>
          </form>
        </div>
      )}
    </div>
  );
}
