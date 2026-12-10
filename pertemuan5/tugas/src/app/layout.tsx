import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daftar Tugas Mahasiswa | Rifki Nurohmat Ramadani (243040054)",
  description: "Tugas Terstruktur Modul 5 Praktikum Web — Next.js, Prisma ORM, dan Supabase",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}
