export interface ItemInventaris {
  id: number;
  nama: string;
  kategori: "Audio" | "Kamera" | "Perlengkapan" | "Lainnya";
  jumlah: number;
  tersedia: boolean;
}

const dataAwal: ItemInventaris[] = [
  { id: 1, nama: "Kamera Mirrorless Sony A6400", kategori: "Kamera", jumlah: 2, tersedia: true },
  { id: 2, nama: "Wireless Mic Clip-On Dual", kategori: "Audio", jumlah: 4, tersedia: true },
  { id: 3, nama: "Proyektor Portable Full HD", kategori: "Perlengkapan", jumlah: 1, tersedia: false },
];

declare global {
  var daftarInventarisStore: ItemInventaris[] | undefined;
}

if (!globalThis.daftarInventarisStore) {
  globalThis.daftarInventarisStore = [...dataAwal];
}

export function getSemuaInventaris(): ItemInventaris[] {
  return globalThis.daftarInventarisStore ?? [];
}

export function setSemuaInventaris(daftarBaru: ItemInventaris[]): void {
  globalThis.daftarInventarisStore = daftarBaru;
}
