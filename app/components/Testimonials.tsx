const testimonials = [
  {
    name: "Aina, Shah Alam",
    quote:
      "Sambal paling sedap pernah try! Pedas tapi ada rasa rempah, bukan pedas hampa je. Dah repeat order 3 kali.",
  },
  {
    name: "Faizal, Johor Bahru",
    quote:
      "Order untuk bekal kerja, confirm lauk simple pun jadi sedap sebab sambal ni memang power.",
  },
  {
    name: "Nurul, Kuantan",
    quote:
      "Packaging kemas, selamat sampai, dan rasa memang macam masak sendiri. Recommend sangat!",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <span className="text-sm font-semibold uppercase tracking-wide text-red-600">
          Testimoni Pelanggan
        </span>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Apa Kata Mereka Yang Dah Cuba
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl border border-black/5 bg-white/70 p-6 shadow-sm"
          >
            <div className="text-amber-500">★★★★★</div>
            <blockquote className="mt-3 text-sm text-[var(--foreground)]/80">
              {`"${t.quote}"`}
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold">
              {t.name}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-[var(--foreground)]/40">
        *Testimoni contoh untuk paparan. Gantikan dengan ulasan pelanggan
        sebenar bila sudah tersedia.
      </p>
    </section>
  );
}
