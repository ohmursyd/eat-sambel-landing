import { TIKTOK_URL } from "./Navbar";

const steps = [
  {
    no: "01",
    title: "Follow & Tengok Produk",
    desc: "Follow TikTok @eatsambelmy untuk tengok varian sambal terkini & harga semasa.",
  },
  {
    no: "02",
    title: "Order di TikTok Shop",
    desc: "Pilih varian & kuantiti, checkout terus di TikTok Shop — senang & selamat.",
  },
  {
    no: "03",
    title: "Sambal Sampai Depan Rumah",
    desc: "Kami bungkus & pos melalui courier terpercaya, tracking number akan dihantar.",
  },
];

export default function HowToOrder() {
  return (
    <section id="order" className="bg-red-700 px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-orange-200">
            Cara Order
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            3 Langkah Je Nak Rasa Sambal Eat Sambel
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.no} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/15 text-xl font-bold">
                {s.no}
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-white/80">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-red-700 shadow-lg transition hover:bg-orange-50"
          >
            Order di TikTok Shop Sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
