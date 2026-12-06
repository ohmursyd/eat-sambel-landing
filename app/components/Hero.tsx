import { TIKTOK_URL } from "./Navbar";

export default function Hero() {
  return (
    <section id="top" className="bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:py-32">
        <div>
          <p className="text-sm text-text-secondary">100% homemade, tanpa MSG tambahan</p>

          <h1 className="mt-6 text-4xl font-medium leading-[1.08] text-text-primary sm:text-5xl">
            Sambal sedap, terus dari dapur ke rumah anda
          </h1>

          <p className="mt-5 max-w-md text-lg leading-7 text-text-secondary">
            Eat Sambel masak sambal macam masak untuk keluarga sendiri —
            rempah penuh, pedas kena, tak de main-main. Sekali cuba, confirm
            nak tambah dalam senarai beli bulanan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
            >
              Shop di TikTok Shop
            </a>
            <a
              href="#produk"
              className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
            >
              Tengok produk →
            </a>
          </div>

          <div className="mt-12 flex gap-10 border-t border-hairline pt-6 text-sm text-text-secondary">
            <div>
              <p className="text-2xl font-medium tabular-nums text-text-primary">100%</p>
              <p className="mt-0.5">Halal &amp; homemade</p>
            </div>
            <div>
              <p className="text-2xl font-medium tabular-nums text-text-primary">0</p>
              <p className="mt-0.5">MSG tambahan</p>
            </div>
            <div>
              <p className="text-2xl font-medium text-text-primary">@eatsambelmy</p>
              <p className="mt-0.5">TikTok</p>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <SambalJar />
        </div>
      </div>
    </section>
  );
}

function SambalJar() {
  return (
    <div className="relative aspect-square w-full rounded-[20px] border border-hairline bg-card p-10 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <svg viewBox="0 0 200 220" className="h-full w-full" role="img" aria-label="Balang sambal Eat Sambel">
        <defs>
          <linearGradient id="sambalFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8552f" />
            <stop offset="100%" stopColor="var(--accent-ink)" />
          </linearGradient>
          <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* steam */}
        <path
          d="M78 40c-6-10 6-14 0-26M100 36c-6-10 6-16 0-28M122 40c-6-10 6-14 0-26"
          stroke="var(--text-muted)"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* jar lid */}
        <rect x="58" y="46" width="84" height="20" rx="6" fill="var(--raised)" stroke="var(--hairline)" />
        <rect x="64" y="40" width="72" height="10" rx="4" fill="var(--raised)" stroke="var(--hairline)" />

        {/* jar body */}
        <path
          d="M52 66h96v100c0 18-21.5 32-48 32s-48-14-48-32V66Z"
          fill="var(--card)"
          stroke="var(--hairline)"
          strokeWidth="1.5"
        />
        {/* sambal fill */}
        <path
          d="M52 110h96v56c0 18-21.5 32-48 32s-48-14-48-32v-56Z"
          fill="url(#sambalFill)"
        />
        {/* chili flecks in the sambal */}
        <circle cx="78" cy="132" r="2.2" fill="#f4c89a" opacity="0.8" />
        <circle cx="112" cy="146" r="1.8" fill="#f4c89a" opacity="0.7" />
        <circle cx="94" cy="160" r="2" fill="#f4c89a" opacity="0.75" />
        <circle cx="122" cy="124" r="1.6" fill="#f4c89a" opacity="0.6" />
        {/* glass shine */}
        <rect x="58" y="70" width="18" height="124" fill="url(#glassShine)" />

        {/* tag label tied to the jar neck */}
        <path d="M100 50v12" stroke="var(--text-muted)" strokeWidth="1.2" />
        <g transform="translate(86 60) rotate(-6)">
          <rect width="34" height="20" rx="3" fill="var(--card)" stroke="var(--hairline)" />
          <circle cx="7" cy="10" r="1.6" fill="var(--text-muted)" />
          <text x="19" y="13" textAnchor="middle" fontSize="6.5" fontWeight="500" fill="var(--text-secondary)">
            Eat Sambel
          </text>
        </g>
      </svg>
    </div>
  );
}
