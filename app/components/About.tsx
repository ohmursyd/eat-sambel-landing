const points = [
  {
    emoji: "🔥",
    title: "Resipi Turun-Temurun",
    desc: "Rempah dikisar sendiri, masak slow dalam kuali besar — bukan sambal botol kilang.",
  },
  {
    emoji: "✅",
    title: "Halal & Bersih",
    desc: "Bahan segar dipilih setiap hari, dapur bersih, proses masak terjaga dari awal sampai bungkus.",
  },
  {
    emoji: "📦",
    title: "Siap Hantar Serata Malaysia",
    desc: "Dibungkus kemas & selamat, pos melalui courier terpercaya terus ke depan rumah anda.",
  },
  {
    emoji: "❤️",
    title: "Dibuat Dengan Hati",
    desc: "Setiap balang sambal dimasak macam untuk family sendiri — itu rahsia kenapa orang asyik repeat order.",
  },
];

export default function About() {
  return (
    <section id="tentang" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-2 md:items-center">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-red-600">
            Tentang Kami
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            Dari Dapur Kecil, Jadi Kegilaan Ramai Peminat Sambal
          </h2>
          <p className="mt-4 text-[var(--foreground)]/70">
            Eat Sambel bermula dari satu niat simple — nak kongsikan sambal
            rumah yang sedap tu kat lebih ramai orang yang tak sempat masak
            sendiri, tapi tetap nak rasa sambal yang {`"real"`}, pedas berlapis
            dan ada rasa rempah yang kuat. Setiap batch kami masak secara
            kecil-kecilan supaya kualiti dan rasa terjaga — bukan produksi
            massa.
          </p>
          <p className="mt-4 text-[var(--foreground)]/70">
            Kini Eat Sambel sudah jadi pilihan ramai pelanggan di seluruh
            Malaysia yang nak sambal power untuk lauk harian, bekal kerja,
            atau sekadar nasi + telur + sambal — dah cukup bahagia.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-black/5 bg-white/60 p-5 shadow-sm"
            >
              <div className="text-3xl">{p.emoji}</div>
              <h3 className="mt-3 font-semibold">{p.title}</h3>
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
