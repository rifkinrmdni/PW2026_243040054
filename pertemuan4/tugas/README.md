# Inventaris UKM — Tugas Terstruktur Modul 4 (Praktikum Web)

- **Nama:** Rifki Nurohmat Ramadani
- **NPM:** 243040054
- **Mata Kuliah:** Praktikum Web (Modul 4: Data Fetching & Route Handlers API)
- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS)

## Fitur Utama
1. **Route Handlers CRUD Lengkap (`/api/inventaris` & `/api/inventaris/[id]`):**
   - `GET /api/inventaris` (mendukung filter `?cari=` dan `?kategori=`)
   - `POST /api/inventaris` (validasi input -> `400 Bad Request`, sukses -> `201 Created`)
   - `GET /api/inventaris/[id]` (detail item -> `200 OK`, tidak ditemukan -> `404 Not Found`)
   - `PATCH /api/inventaris/[id]` (ubah status `tersedia`/`dipinjam` & ubah `jumlah` unit)
   - `DELETE /api/inventaris/[id]` (hapus item -> `200 OK`, ID tidak ditemukan -> `404 Not Found`)
2. **Antarmuka Client Component (`app/components/InventarisClient.tsx`):**
   - Ringkasan KPI (Jenis Item, Tersedia, Total Unit), form tambah barang, pencarian, filter kategori, ubah jumlah unit, toggle status, dan hapus item.
3. **Konsumsi API Publik di Server Component (`app/referensi`):**
   - Mengambil data dari `https://dummyjson.com/products?limit=6` dan detail `https://dummyjson.com/products/[id]` lengkap dengan `loading.tsx`, `error.tsx`, dan validasi `notFound()`.

## Cara Menjalankan
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` di browser atau uji endpoint `http://localhost:3000/api/inventaris` di Postman.
