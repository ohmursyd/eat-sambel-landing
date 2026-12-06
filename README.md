# Eat Sambel — Landing Page + Storefront

Landing page & storefront ringkas untuk **Eat Sambel**, business sambal homemade (TikTok [@eatsambelmy](https://www.tiktok.com/@eatsambelmy)).

Dibina dengan **Next.js (App Router) + TypeScript + Tailwind CSS v4**, di-export sebagai static site dan di-deploy di **Netlify**. Data (produk, akaun, troli, order) disimpan di **Supabase** (Postgres + Auth), diakses terus dari browser guna publishable key (RLS protect semua jadual).

## Ciri-ciri

- Landing page (Hero, Tentang, Produk, Testimoni, Cara Order)
- Sign up / log masuk (Supabase Auth, email+password)
- Tambah produk ke troli, checkout → buat order (`/cart`)
- Admin panel (`/admin`, admin-only): urus produk (tambah/edit harga & stok/padam) dan tengok semua order

## Struktur

- `app/page.tsx` — susunan section landing page
- `app/components/` — `Navbar`, `Hero`, `About`, `Products`, `Testimonials`, `HowToOrder`, `Footer`
- `app/sign-in/`, `app/sign-up/` — auth pages
- `app/cart/` — troli + checkout
- `app/admin/` — admin panel (produk & order)
- `context/AuthContext.tsx`, `context/CartContext.tsx` — state auth & troli
- `lib/supabaseClient.ts` — Supabase client + types
- `next.config.ts` — `output: "export"` untuk static deploy di Netlify

## Setup

1. Salin `.env.example` → `.env.local` dan isi `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` (guna publishable key, bukan secret key).
2. `npm install`
3. `npm run dev`

## Build (static export)

```bash
npm run build
```

Output static site akan dijana dalam folder `out/`. Env var `NEXT_PUBLIC_*` perlu ada semasa build (static export inline nilai ni ke dalam JS bundle) — set kat Netlify env vars untuk production build.

## Deploy

Site ini deploy terus ke Netlify dari folder `out/` (static export, tiada server diperlukan). Semua logik auth/data jalan client-side terus ke Supabase.

## Jadikan seseorang admin

Tiada UI untuk ini (sengaja, supaya tak boleh self-promote). Lepas user sign up, admin run SQL ni di Supabase:

```sql
update public.profiles set is_admin = true where email = 'admin@email.com';
```

## Nota

Kandungan produk & testimoni awal adalah **placeholder/contoh** — admin boleh terus tukar harga/stok/produk melalui `/admin` panel. Checkout tidak ada payment gateway — pembayaran disahkan manual via WhatsApp lepas order dihantar.
