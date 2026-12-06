"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, User, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import ChiliMark from "./ChiliMark";

const TIKTOK_URL = "https://www.tiktok.com/@eatsambelmy";
const WHATSAPP_URL = "https://wa.me/60";

export default function Navbar() {
  const { user, profile, isAdmin, signOut, loading } = useAuth();
  const { totalCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-hairline bg-background/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link href="/#top" className="flex items-center gap-2 text-[17px] font-medium text-text-primary">
          <ChiliMark className="h-5 w-5 text-accent" />
          <span>Eat Sambel</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-text-secondary md:flex">
          <a href="/#tentang" className="transition-colors hover:text-text-primary">
            Tentang
          </a>
          <a href="/#produk" className="transition-colors hover:text-text-primary">
            Produk
          </a>
          <a href="/#testimoni" className="transition-colors hover:text-text-primary">
            Testimoni
          </a>
          <a href="/#order" className="transition-colors hover:text-text-primary">
            Cara order
          </a>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/cart"
            className="relative rounded-lg border border-hairline p-2 text-text-secondary transition-colors hover:bg-raised"
            aria-label="Troli"
          >
            <ShoppingCart className="h-[18px] w-[18px]" strokeWidth={1.5} />
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-medium text-white tabular-nums">
                {totalCount}
              </span>
            )}
          </Link>

          {!loading && !user && (
            <Link
              href="/sign-in"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-ink"
            >
              Log masuk
            </Link>
          )}

          {!loading && user && (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-lg border border-hairline px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-raised"
              >
                <User className="h-[16px] w-[16px]" strokeWidth={1.5} />
                <span className="hidden sm:inline">
                  {profile?.full_name || user.email?.split("@")[0]}
                </span>
              </button>
              {menuOpen && (
                <div
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-hairline bg-card shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-raised"
                      onClick={() => setMenuOpen(false)}
                    >
                      <Settings className="h-[16px] w-[16px]" strokeWidth={1.5} />
                      Admin panel
                    </Link>
                  )}
                  <Link
                    href="/cart"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-text-secondary transition-colors hover:bg-raised"
                    onClick={() => setMenuOpen(false)}
                  >
                    <ShoppingCart className="h-[16px] w-[16px]" strokeWidth={1.5} />
                    Troli saya
                  </Link>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      signOut();
                    }}
                    className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-accent-ink transition-colors hover:bg-raised"
                  >
                    <LogOut className="h-[16px] w-[16px]" strokeWidth={1.5} />
                    Log keluar
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export { TIKTOK_URL, WHATSAPP_URL };
