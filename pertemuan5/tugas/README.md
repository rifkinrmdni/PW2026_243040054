# Tugas Terstruktur Modul 5 — Integrasi Database (ORM & CRUD)

- **Nama:** Rifki Nurohmat Ramadani
- **NPM:** 243040054
- **Mata Kuliah:** Praktikum Web (Teknik Informatika, Universitas Pasundan)
- **Tema Proyek:** Daftar Tugas Mahasiswa (To-Do List)

## Cara Menjalankan Proyek

1. Salin `.env.example` menjadi `.env` (atau langsung isi `.env`) dengan `DATABASE_URL` (Transaction Pooler port 6543) dan `DIRECT_URL` (Session Pooler port 5432) dari Supabase.
2. Jika folder `node_modules` belum ada, jalankan `npm install`.
3. Sinkronkan skema Prisma ke Supabase:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
