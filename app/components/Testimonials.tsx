import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Aina, Shah Alam",
    quote:
      "Sambal paling sedap pernah try. Pedas tapi ada rasa rempah, bukan pedas hampa je. Dah repeat order 3 kali.",
  },
  {
    name: "Faizal, Johor Bahru",
    quote:
      "Order untuk bekal kerja, confirm lauk simple pun jadi sedap sebab sambal ni memang power.",
  },
  {
    name: "Nurul, Kuantan",
    quote:
      "Packaging kemas, selamat sampai, dan rasa memang macam masak sendiri. Recommend sangat.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-3xl font-medium text-text-primary sm:text-4xl">
        Apa kata mereka yang dah cuba
      </h2>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.name}
            className="rounded-2xl border border-hairline bg-card p-6"
          >
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <blockquote className="mt-3 text-sm leading-6 text-text-secondary">
              {t.quote}
            </blockquote>
            <figcaption className="mt-4 text-sm font-medium text-text-primary">
              {t.name}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-xs text-text-muted">
        Testimoni contoh untuk paparan. Gantikan dengan ulasan pelanggan
        sebenar bila sudah tersedia.
      </p>
    </section>
  );
}
