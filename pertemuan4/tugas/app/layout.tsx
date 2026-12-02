import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inventaris UKM — Tugas Terstruktur Modul 4",
  description: "Sistem Inventaris UKM dengan Next.js 16 Route Handlers & Server Component API Fetching",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-[#F8F7F4] text-stone-900 antialiased">
        <header className="sticky top-0 z-10 border-b border-stone-200/80 bg-white/90 backdrop-blur-xs">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className="text-base font-bold tracking-tight text-stone-900">
              Inventaris UKM
            </Link>
            <nav className="flex items-center gap-6 text-sm font-medium text-stone-600">
              <Link href="/" className="transition hover:text-stone-950">
                Daftar Inventaris
              </Link>
              <Link href="/referensi" className="transition hover:text-stone-950">
                Referensi Katalog (API Publik)
              </Link>
              <Link href="/api/inventaris" target="_blank" className="transition hover:text-stone-950">
                JSON API
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>

        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-4 text-xs text-stone-500">
            <span>Inventaris UKM • Tugas Terstruktur Modul 4 Praktikum Web</span>
            <span>Rifki Nurohmat Ramadani — 243040054</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
