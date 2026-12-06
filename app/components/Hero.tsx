import { TIKTOK_URL } from "./Navbar";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-orange-500 text-white"
    >
      {/* decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-orange-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-red-900/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-semibold tracking-wide uppercase">
            100% Homemade · Pedas Mantap
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl">
            Sambal Sedap,
            <br />
            Terus Dari Dapur ke Rumah Anda.
          </h1>

          <p className="mt-5 max-w-md text-lg text-white/90">
            Eat Sambel masak sambal macam masak untuk keluarga sendiri —
            rempah penuh, pedas kena, tak de main-main. Sekali cuba, confirm
            nak tambah dalam senarai beli bulanan.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-red-700 shadow-lg transition hover:bg-orange-50"
            >
              Shop di TikTok Shop
            </a>
            <a
              href="#produk"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Tengok Produk
            </a>
          </div>

          <div className="mt-10 flex gap-8 text-sm text-white/80">
            <div>
              <p className="text-2xl font-bold text-white">100%</p>
              <p>Halal &amp; Homemade</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">0</p>
              <p>MSG Tambahan</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">@eatsambelmy</p>
              <p>Follow di TikTok</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm">
          <div className="absolute inset-0 rounded-[2.5rem] bg-white/10 backdrop-blur-sm" />
          <div className="absolute inset-6 flex items-center justify-center rounded-[2rem] bg-gradient-to-br from-orange-300 to-red-500 text-7xl shadow-2xl">
            🌶️🥘
          </div>
        </div>
      </div>
    </section>
  );
}
