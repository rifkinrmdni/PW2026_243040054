"use client";

import { useEffect, useState } from "react";
import type { ItemInventaris } from "@/lib/inventarisStore";

const KATEGORI_FILTER = ["Semua", "Kamera", "Audio", "Perlengkapan", "Lainnya"] as const;

export default function InventarisClient() {
  const [daftarItem, setDaftarItem] = useState<ItemInventaris[]>([]);
  const [cari, setCari] = useState("");
  const [filterKategori, setFilterKategori] = useState<string>("Semua");
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState<ItemInventaris["kategori"]>("Kamera");
  const [jumlah, setJumlah] = useState("");
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  async function muatInventaris(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError("");
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set("cari", kata.trim());
      if (kat !== "Semua") params.set("kategori", kat);

      const query = params.toString();
      const res = await fetch(query ? `/api/inventaris?${query}` : "/api/inventaris", {
        cache: "no-store",
      });
      if (!res.ok) throw new Error("Gagal memuat data inventaris.");
      const json = await res.json();
      setDaftarItem(json.data ?? []);
    } catch (err) {
      setPesanError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    muatInventaris("", "Semua");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleTambah(e: React.FormEvent) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");

    const res = await fetch("/api/inventaris", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nama,
        kategori,
        jumlah: Number(jumlah),
      }),
    });

    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal menambahkan barang.");
      return;
    }

    setNama("");
    setJumlah("");
    setPesanSukses(json.pesan || "Barang tersimpan.");
    await muatInventaris(cari, filterKategori);
  }

  async function handleToggleStatus(item: ItemInventaris) {
    setPesanError("");
    const res = await fetch(`/api/inventaris/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tersedia: !item.tersedia }),
    });
    if (res.ok) {
      await muatInventaris(cari, filterKategori);
    }
  }

  async function handleUbahJumlah(item: ItemInventaris, delta: number) {
    const jumlahBaru = item.jumlah + delta;
    if (jumlahBaru <= 0) return;

    setPesanError("");
    const res = await fetch(`/api/inventaris/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jumlah: jumlahBaru }),
    });
    if (res.ok) {
      await muatInventaris(cari, filterKategori);
    }
  }

  async function handleHapus(id: number) {
    setPesanError("");
    const res = await fetch(`/api/inventaris/${id}`, { method: "DELETE" });
    if (res.ok) {
      await muatInventaris(cari, filterKategori);
    }
  }

  const totalTersedia = daftarItem.filter((m) => m.tersedia).length;
  const totalUnit = daftarItem.reduce((acc, m) => acc + m.jumlah, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900">
            Manajemen Inventaris UKM
          </h1>
          <p className="mt-1 text-sm text-stone-600">
            Kelola data ketersediaan dan peminjaman perlengkapan UKM
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center shadow-2xs">
            <div className="text-lg font-bold text-stone-900">{daftarItem.length}</div>
            <div className="text-[11px] font-semibold text-stone-500">JENIS ITEM</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center shadow-2xs">
            <div className="text-lg font-bold text-stone-900">{totalTersedia}</div>
            <div className="text-[11px] font-semibold text-stone-500">TERSEDIA</div>
          </div>
          <div className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-center shadow-2xs">
            <div className="text-lg font-bold text-stone-900">{totalUnit}</div>
            <div className="text-[11px] font-semibold text-stone-500">TOTAL UNIT</div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleTambah}
        className="space-y-3 rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
      >
        <h2 className="text-sm font-bold text-stone-900">Tambah Barang Baru (POST /api/inventaris)</h2>
        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama barang (mis. Tripod Pro)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-stone-900"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value as ItemInventaris["kategori"])}
            className="rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-stone-900"
          >
            <option value="Kamera">Kamera</option>
            <option value="Audio">Audio</option>
            <option value="Perlengkapan">Perlengkapan</option>
            <option value="Lainnya">Lainnya</option>
          </select>
          <input
            type="number"
            placeholder="Jumlah unit"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-stone-900"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            + Simpan Barang
          </button>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-[240px] flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama barang, misalnya kamera atau mic..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-stone-900"
          />
          <button
            type="button"
            onClick={() => muatInventaris(cari, filterKategori)}
            className="cursor-pointer rounded-xl bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_FILTER.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatInventaris(cari, kat);
              }}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                filterKategori === kat
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 bg-white text-stone-700 hover:bg-stone-100"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {pesanError}
        </p>
      )}

      {pesanSukses && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {pesanSukses}
        </p>
      )}

      {loading ? (
        <p className="text-sm text-stone-500">Memuat data dari /api/inventaris...</p>
      ) : daftarItem.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-stone-500">
          Tidak ada barang inventaris yang cocok.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarItem.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
                    {item.kategori}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      item.tersedia
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.tersedia ? "Tersedia" : "Dipinjam"}
                  </span>
                </div>
                <h3 className="mt-1.5 text-base font-bold text-stone-900">{item.nama}</h3>
                <div className="mt-2 flex items-center gap-3 text-sm text-stone-700">
                  <span>
                    Jumlah: <strong className="text-stone-900">{item.jumlah} unit</strong>
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleUbahJumlah(item, -1)}
                      disabled={item.jumlah <= 1}
                      className="cursor-pointer rounded-md border border-stone-300 px-2 py-0.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUbahJumlah(item, 1)}
                      className="cursor-pointer rounded-md border border-stone-300 px-2 py-0.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                    >
                      +1
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3.5">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(item)}
                  className="cursor-pointer rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-800 transition hover:bg-stone-50"
                >
                  {item.tersedia ? "Tandai Dipinjam (PATCH)" : "Tandai Tersedia (PATCH)"}
                </button>
                <button
                  type="button"
                  onClick={() => handleHapus(item.id)}
                  className="cursor-pointer rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
