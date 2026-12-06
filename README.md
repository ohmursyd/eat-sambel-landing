# Eat Sambel — Landing Page

Landing page rasmi untuk **Eat Sambel**, business sambal homemade (TikTok [@eatsambelmy](https://www.tiktok.com/@eatsambelmy)).

Dibina dengan **Next.js (App Router) + TypeScript + Tailwind CSS v4**, di-export sebagai static site dan di-deploy di **Netlify**.

## Struktur

- `app/page.tsx` — susunan section landing page
- `app/components/` — `Navbar`, `Hero`, `About`, `Products`, `Testimonials`, `HowToOrder`, `Footer`
- `app/layout.tsx` — metadata & font
- `next.config.ts` — `output: "export"` untuk static deploy di Netlify

## Dev

```bash
npm install
npm run dev
```

## Build (static export)

```bash
npm run build
```

Output static site akan dijana dalam folder `out/`.

## Deploy

Site ini deploy terus ke Netlify dari folder `out/` (static export, tiada server diperlukan).

## Nota

Kandungan produk & testimoni dalam repo ini adalah **placeholder/contoh** — tukar dengan maklumat produk sebenar, harga, gambar dan testimoni pelanggan betul sebelum go-live sepenuhnya.
