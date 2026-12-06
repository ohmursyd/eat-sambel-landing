const products = [
  {
    emoji: "🌶️",
    name: "Sambal Nyet Original",
    desc: "Sambal signature — pedas seimbang, sedap dengan apa-apa lauk.",
    tag: "Best Seller",
  },
  {
    emoji: "🐟",
    name: "Sambal Bilis",
    desc: "Bilis rangup bercampur sambal pekat, power untuk breakfast.",
    tag: "Classic",
  },
  {
    emoji: "🥚",
    name: "Sambal Petai",
    desc: "Untuk peminat petai tegar — pekat, berbau wangi, pedas mantap.",
    tag: "Limited Batch",
  },
  {
    emoji: "🔥",
    name: "Sambal Extra Pedas",
    desc: "Versi untuk yang tahan cabaran — level pedas naik dua kali ganda.",
    tag: "Pedas Gila",
  },
];

export default function Products() {
  return (
    <section
      id="produk"
      className="bg-gradient-to-b from-orange-50 to-[var(--background)] px-6 py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-red-600">
            Produk Kami
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Pilih Sambal Ikut Citarasa Anda
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[var(--foreground)]/70">
            Semua varian dimasak fresh mengikut tempahan batch. Harga &amp;
            saiz balang boleh semak terus di TikTok Shop kami.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.name}
              className="group rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl">{p.emoji}</span>
                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                  {p.tag}
                </span>
              </div>
              <h3 className="mt-4 font-semibold">{p.name}</h3>
              <p className="mt-1 text-sm text-[var(--foreground)]/60">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
