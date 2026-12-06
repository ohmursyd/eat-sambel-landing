import { TIKTOK_URL } from "./Navbar";

const steps = [
  {
    no: "01",
    title: "Follow & tengok produk",
    desc: "Follow TikTok @eatsambelmy untuk tengok varian sambal terkini & harga semasa.",
  },
  {
    no: "02",
    title: "Order di TikTok Shop",
    desc: "Pilih varian & kuantiti, checkout terus di TikTok Shop — senang & selamat.",
  },
  {
    no: "03",
    title: "Sambal sampai depan rumah",
    desc: "Kami bungkus & pos melalui courier terpercaya, tracking number akan dihantar.",
  },
];

export default function HowToOrder() {
  return (
    <section id="order" className="bg-raised px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-medium text-text-primary sm:text-4xl">
          3 langkah je nak rasa sambal Eat Sambel
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.no}>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-card text-sm font-medium tabular-nums text-accent">
                {s.no}
              </div>
              <h3 className="mt-4 font-medium text-text-primary">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-text-secondary">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-lg bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
          >
            Order di TikTok Shop sekarang
          </a>
        </div>
      </div>
    </section>
  );
}
