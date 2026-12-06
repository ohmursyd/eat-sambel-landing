import { Flame, ShieldCheck, Package, Heart } from "lucide-react";

const points = [
  {
    Icon: Flame,
    title: "Resipi turun-temurun",
    desc: "Rempah dikisar sendiri, masak slow dalam kuali besar — bukan sambal botol kilang.",
  },
  {
    Icon: ShieldCheck,
    title: "Halal & bersih",
    desc: "Bahan segar dipilih setiap hari, dapur bersih, proses masak terjaga dari awal sampai bungkus.",
  },
  {
    Icon: Package,
    title: "Siap hantar serata Malaysia",
    desc: "Dibungkus kemas & selamat, pos melalui courier terpercaya terus ke depan rumah anda.",
  },
  {
    Icon: Heart,
    title: "Dibuat dengan hati",
    desc: "Setiap balang sambal dimasak macam untuk family sendiri — itu rahsia kenapa orang asyik repeat order.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-medium text-text-primary sm:text-4xl">
            Dari dapur kecil, jadi kegilaan ramai peminat sambal
          </h2>
          <p className="mt-4 leading-7 text-text-secondary">
            Eat Sambel bermula dari satu niat simple — nak kongsikan sambal
            rumah yang sedap tu kat lebih ramai orang yang tak sempat masak
            sendiri, tapi tetap nak rasa sambal yang {`"real"`}, pedas berlapis
            dan ada rasa rempah yang kuat. Setiap batch kami masak secara
            kecil-kecilan supaya kualiti dan rasa terjaga — bukan produksi
            massa.
          </p>
          <p className="mt-4 leading-7 text-text-secondary">
            Kini Eat Sambel sudah jadi pilihan ramai pelanggan di seluruh
            Malaysia yang nak sambal power untuk lauk harian, bekal kerja,
            atau sekadar nasi, telur dan sambal — dah cukup bahagia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {points.map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-hairline bg-card p-5"
            >
              <Icon className="h-[18px] w-[18px] text-text-secondary" strokeWidth={1.5} />
              <h3 className="mt-3 font-medium text-text-primary">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-text-secondary">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
