# Catatan Praktikum (Pertemuan 5)

Aplikasi CRUD Catatan menggunakan Next.js, Prisma ORM, dan Supabase PostgreSQL.

## Cara Menjalankan

1. Ekstrak folder `pertemuan5` dari file zip.
2. Buka folder `pertemuan5` di terminal / VS Code.
3. Install dependensi:
   ```bash
   npm install
   ```
4. Sinkronkan skema Prisma ke database Supabase:
   ```bash
   npx prisma db push
   npx prisma generate
   ```
5. Jalankan server development:
   ```bash
   npm run dev
   ```
6. Buka `http://localhost:3000` di browser.

> **Catatan Jaringan:** Jika muncul error `Can't reach database server`, pastikan Wi-Fi kamu tidak memblokir port `6543`/`5432` (disarankan menggunakan **Hotspot HP**) dan status project di dashboard Supabase dalam kondisi **Active** (tidak *Paused*).
