import { TIKTOK_URL } from "./Navbar";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-black/5 bg-[var(--background)] px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-[var(--foreground)]/60 md:flex-row">
        <div className="flex items-center gap-2 font-semibold text-[var(--foreground)]">
          <span className="text-xl">🌶️</span>
          <span>Eat Sambel</span>
        </div>

        <div className="flex gap-6">
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-red-600"
          >
            TikTok @eatsambelmy
          </a>
          <a href="#tentang" className="transition hover:text-red-600">
            Tentang
          </a>
          <a href="#produk" className="transition hover:text-red-600">
            Produk
          </a>
        </div>

        <p>&copy; {new Date().getFullYear()} Eat Sambel. Semua hak terpelihara.</p>
      </div>
    </footer>
  );
}
