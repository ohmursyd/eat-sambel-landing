"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

const TIKTOK_URL = "https://www.tiktok.com/@eatsambelmy";
const WHATSAPP_URL = "https://wa.me/60";

export default function Navbar() {
  const { user, profile, isAdmin, signOut, loading } = useAuth();
  const { totalCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-[var(--background)]/90 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/#top" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🌶️</span>
          <span>Eat Sambel</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-[var(--foreground)]/70 md:flex">
          <a href="/#tentang" className="transition hover:text-red-600">
            Tentang
          </a>
          <a href="/#produk" className="transition hover:text-red-600">
            Produk
          </a>
          <a href="/#testimoni" className="transition hover:text-red-600">
            Testimoni
          </a>
          <a href="/#order" className="transition hover:text-red-600">
            Cara Order
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/cart"
            className="relative rounded-full border border-black/10 p-2 text-lg transition hover:bg-black/5"
            aria-label="Troli"
          >
            🛒
            {totalCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-bold text-white">
                {totalCount}
              </span>
            )}
          </Link>

          {!loading && !user && (
            <Link
              href="/sign-in"
              className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-red-700"
            >
              Log Masuk
            </Link>
          )}

          {!loading && user && (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-black/10 px-3 py-2 text-sm font-medium transition hover:bg-black/5"
              >
                <span>👤</span>
                <span className="hidden sm:inline">
                  {profile?.full_name || user.email?.split("@")[0]}
                </span>
              </button>
              {menuOpen && (
                <div
                  className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-black/10 bg-white shadow-lg"
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className="block px-4 py-3 text-sm hover:bg-orange-50"
                      onClick={() => setMenuOpen(false)}
                    >
                      ⚙️ Admin Panel
                    </Link>
                  )}
                  <Link
                    href="/cart"
                    className="block px-4 py-3 text-sm hover:bg-orange-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    🛒 Troli Saya
                  </Link>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      signOut();
                    }}
                    className="block w-full px-4 py-3 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Log Keluar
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
