import { TIKTOK_URL } from "./Navbar";
import ChiliMark from "./ChiliMark";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline bg-background px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-text-secondary md:flex-row">
        <div className="flex items-center gap-2 font-medium text-text-primary">
          <ChiliMark className="h-4 w-4 text-accent" />
          <span>Eat Sambel</span>
        </div>

        <div className="flex gap-6">
          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-text-primary"
          >
            TikTok @eatsambelmy
          </a>
          <a href="#tentang" className="transition-colors hover:text-text-primary">
            Tentang
          </a>
          <a href="#produk" className="transition-colors hover:text-text-primary">
            Produk
          </a>
        </div>

        <p>&copy; {new Date().getFullYear()} Eat Sambel. Semua hak terpelihara.</p>
      </div>
    </footer>
  );
}
