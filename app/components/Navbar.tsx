const TIKTOK_URL = "https://www.tiktok.com/@eatsambelmy";
const WHATSAPP_URL = "https://wa.me/60";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[var(--background)]/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🌶️</span>
          <span>Eat Sambel</span>
        </a>

        <div className="hidden items-center gap-8 text-sm font-medium text-[var(--foreground)]/70 md:flex">
          <a href="#tentang" className="transition hover:text-red-600">
            Tentang
          </a>
          <a href="#produk" className="transition hover:text-red-600">
            Produk
          </a>
          <a href="#testimoni" className="transition hover:text-red-600">
            Testimoni
          </a>
          <a href="#order" className="transition hover:text-red-600">
            Cara Order
          </a>
        </div>

        <a
          href={TIKTOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
        >
          Order Sekarang
        </a>
      </nav>
    </header>
  );
}

export { TIKTOK_URL, WHATSAPP_URL };
