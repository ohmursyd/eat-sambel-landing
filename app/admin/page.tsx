"use client";

import { useEffect, useState, useCallback } from "react";
import { Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import {
  supabase,
  Product,
  Order,
  OrderItem,
  OrderStatus,
  formatMYR,
} from "@/lib/supabaseClient";

type Tab = "products" | "orders";

const STATUS_OPTIONS: OrderStatus[] = [
  "pending",
  "confirmed",
  "shipped",
  "completed",
  "cancelled",
];

const STATUS_LABEL: Record<OrderStatus, string> = {
  pending: "Menunggu",
  confirmed: "Disahkan",
  shipped: "Dihantar",
  completed: "Selesai",
  cancelled: "Dibatalkan",
};

const emptyForm = {
  name: "",
  slug: "",
  description: "",
  price: "",
  tag: "",
  stock: "100",
  is_active: true,
};

export default function AdminPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [tab, setTab] = useState<Tab>("products");

  if (authLoading) return null;

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-6 py-20 text-center">
        <p className="text-text-secondary">Log masuk dahulu untuk akses admin panel.</p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-6 py-20 text-center">
        <Lock className="mx-auto h-9 w-9 text-text-muted" strokeWidth={1.5} />
        <h1 className="mt-4 text-xl font-medium text-text-primary">Akses ditolak</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Akaun anda bukan admin. Hubungi pemilik sistem kalau ini silap.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <h1 className="text-2xl font-medium text-text-primary">Admin panel — Eat Sambel</h1>

      <div className="mt-6 flex gap-6 border-b border-hairline">
        {(["products", "orders"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 px-1 py-2.5 text-sm font-medium transition-colors ${
              tab === t
                ? "border-accent text-text-primary"
                : "border-transparent text-text-muted hover:text-text-secondary"
            }`}
          >
            {t === "products" ? "Produk" : "Order"}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "products" ? <ProductsTab /> : <OrdersTab />}
      </div>
    </div>
  );
}

function ProductsTab() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true });
    setProducts((data as Product[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function slugify(s: string) {
    return s
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const priceCents = Math.round(parseFloat(form.price) * 100);
    if (!form.name || isNaN(priceCents) || priceCents <= 0) {
      setError("Isi nama & harga yang sah.");
      return;
    }
    setSaving(true);
    const { error } = await supabase.from("products").insert({
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description,
      price_cents: priceCents,
      tag: form.tag,
      stock: parseInt(form.stock) || 0,
      is_active: form.is_active,
      sort_order: products.length + 1,
    });
    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    setForm(emptyForm);
    load();
  }

  async function toggleActive(p: Product) {
    await supabase
      .from("products")
      .update({ is_active: !p.is_active })
      .eq("id", p.id);
    load();
  }

  async function updateStock(p: Product, stock: number) {
    await supabase.from("products").update({ stock }).eq("id", p.id);
    load();
  }

  async function updatePrice(p: Product, priceCents: number) {
    await supabase
      .from("products")
      .update({ price_cents: priceCents })
      .eq("id", p.id);
    load();
  }

  async function handleDelete(p: Product) {
    if (!confirm(`Padam produk "${p.name}"?`)) return;
    await supabase.from("products").delete().eq("id", p.id);
    load();
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleCreate}
        className="grid gap-3 rounded-2xl border border-hairline bg-card p-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <h2 className="col-span-full font-medium text-text-primary">Tambah produk baru</h2>
        <input
          placeholder="Nama produk"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
        />
        <input
          placeholder="Harga (RM)"
          type="number"
          step="0.01"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
        />
        <input
          placeholder="Stok"
          type="number"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          className="rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
        />
        <input
          placeholder="Tag (cth Best Seller)"
          value={form.tag}
          onChange={(e) => setForm({ ...form, tag: e.target.value })}
          className="rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
        />
        <input
          placeholder="Slug (auto jika kosong)"
          value={form.slug}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
        />
        <textarea
          placeholder="Deskripsi"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="col-span-full rounded-lg border border-hairline bg-background px-3 py-2 text-text-primary outline-none focus:border-accent"
          rows={2}
        />
        {error && (
          <p className="col-span-full rounded-lg bg-raised px-3 py-2 text-sm text-accent-ink">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={saving}
          className="col-span-full rounded-lg bg-accent py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-ink disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Tambah produk"}
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-hairline bg-card">
        <table className="w-full text-sm">
          <thead className="border-b border-hairline text-left text-text-muted">
            <tr>
              <th className="p-3 font-normal">Produk</th>
              <th className="p-3 font-normal">Harga</th>
              <th className="p-3 font-normal">Stok</th>
              <th className="p-3 font-normal">Status</th>
              <th className="p-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="p-3 text-text-muted" colSpan={5}>
                  Memuatkan...
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id} className="border-t border-hairline">
                  <td className="p-3 text-text-primary">{p.name}</td>
                  <td className="p-3">
                    <input
                      type="number"
                      step="0.01"
                      defaultValue={(p.price_cents / 100).toFixed(2)}
                      onBlur={(e) =>
                        updatePrice(p, Math.round(parseFloat(e.target.value) * 100))
                      }
                      className="w-24 rounded-md border border-hairline bg-background px-2 py-1 tabular-nums text-text-primary outline-none focus:border-accent"
                    />
                  </td>
                  <td className="p-3">
                    <input
                      type="number"
                      defaultValue={p.stock}
                      onBlur={(e) => updateStock(p, parseInt(e.target.value) || 0)}
                      className="w-20 rounded-md border border-hairline bg-background px-2 py-1 tabular-nums text-text-primary outline-none focus:border-accent"
                    />
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => toggleActive(p)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                        p.is_active ? "text-[#16a34a]" : "text-text-muted"
                      }`}
                    >
                      {p.is_active ? "Aktif" : "Disembunyikan"}
                    </button>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(p)}
                      className="text-text-muted transition-colors hover:text-accent-ink"
                    >
                      Padam
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [itemsByOrder, setItemsByOrder] = useState<Record<string, OrderItem[]>>({});
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });
    setOrders((data as Order[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleExpand(orderId: string) {
    if (expanded === orderId) {
      setExpanded(null);
      return;
    }
    setExpanded(orderId);
    if (!itemsByOrder[orderId]) {
      const { data } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", orderId);
      setItemsByOrder((prev) => ({ ...prev, [orderId]: (data as OrderItem[]) ?? [] }));
    }
  }

  async function updateStatus(orderId: string, status: OrderStatus) {
    await supabase.from("orders").update({ status }).eq("id", orderId);
    load();
  }

  if (loading) return <p className="text-text-muted">Memuatkan order...</p>;
  if (orders.length === 0) return <p className="text-text-muted">Tiada order lagi.</p>;

  return (
    <div className="space-y-3">
      {orders.map((o) => (
        <div
          key={o.id}
          className="rounded-2xl border border-hairline bg-card p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-medium text-text-primary">
                {o.customer_name}{" "}
                <span className="font-mono text-xs text-text-muted">
                  #{o.id.slice(0, 8)}
                </span>
              </p>
              <p className="text-sm text-text-secondary">
                {o.customer_phone} · {new Date(o.created_at).toLocaleString("ms-MY")}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-medium tabular-nums text-accent">
                {formatMYR(o.total_cents)}
              </span>
              <select
                value={o.status}
                onChange={(e) => updateStatus(o.id, e.target.value as OrderStatus)}
                className="rounded-lg border border-hairline bg-background px-3 py-1.5 text-xs font-medium text-text-secondary outline-none focus:border-accent"
              >
                {STATUS_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {STATUS_LABEL[s]}
                  </option>
                ))}
              </select>
              <button
                onClick={() => toggleExpand(o.id)}
                className="text-sm text-text-muted transition-colors hover:text-text-secondary"
              >
                {expanded === o.id ? "Tutup" : "Detail"}
              </button>
            </div>
          </div>

          {expanded === o.id && (
            <div className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm text-text-secondary">
              <p>
                <span className="text-text-muted">Alamat: </span>
                {o.customer_address}
              </p>
              {o.notes && (
                <p>
                  <span className="text-text-muted">Nota: </span>
                  {o.notes}
                </p>
              )}
              <div className="mt-2 space-y-1">
                {(itemsByOrder[o.id] ?? []).map((it) => (
                  <div key={it.id} className="flex justify-between">
                    <span>
                      {it.quantity}x {it.product_name}
                    </span>
                    <span className="tabular-nums">{formatMYR(it.unit_price_cents * it.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
