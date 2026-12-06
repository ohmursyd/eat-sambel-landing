import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eat Sambel | Sambal Sedap Terus Dari Dapur",
  description:
    "Eat Sambel — sambal homemade sedap gila, pedas mantap, tanpa ribet. Order sekarang melalui TikTok Shop & WhatsApp. Terus dari dapur ke rumah anda.",
  keywords: [
    "sambal",
    "eat sambel",
    "sambal homemade",
    "sambal malaysia",
    "jual sambal online",
  ],
  openGraph: {
    title: "Eat Sambel | Sambal Sedap Terus Dari Dapur",
    description:
      "Sambal homemade sedap gila, pedas mantap. Order sekarang melalui TikTok Shop & WhatsApp.",
    siteName: "Eat Sambel",
    locale: "ms_MY",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ms"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
