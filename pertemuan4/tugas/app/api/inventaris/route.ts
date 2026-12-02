import { NextRequest, NextResponse } from "next/server";
import { getSemuaInventaris, ItemInventaris } from "@/lib/inventarisStore";

const KATEGORI_VALID = ["Audio", "Kamera", "Perlengkapan", "Lainnya"] as const;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") || "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") || "").trim();

  let hasil = getSemuaInventaris();

  if (kataKunci) {
    hasil = hasil.filter((item) => item.nama.toLowerCase().includes(kataKunci));
  }

  if (kategori && kategori !== "Semua") {
    hasil = hasil.filter((item) => item.kategori.toLowerCase() === kategori.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const nama = typeof body.nama === "string" ? body.nama.trim() : "";
    const kategoriInput = typeof body.kategori === "string" ? body.kategori.trim() : "Perlengkapan";
    const jumlah = Number(body.jumlah);

    if (!nama || !Number.isFinite(jumlah) || jumlah <= 0) {
      return NextResponse.json(
        { pesan: "Nama barang dan jumlah lebih dari 0 wajib diisi." },
        { status: 400 }
      );
    }

    const kategori: ItemInventaris["kategori"] = (KATEGORI_VALID as readonly string[]).includes(kategoriInput)
      ? (kategoriInput as ItemInventaris["kategori"])
      : "Lainnya";

    const daftar = getSemuaInventaris();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((m) => m.id)) + 1 : 1;

    const itemBaru: ItemInventaris = {
      id: idBaru,
      nama,
      kategori,
      jumlah: Math.floor(jumlah),
      tersedia: true,
    };

    daftar.push(itemBaru);

    return NextResponse.json(
      { pesan: "Barang inventaris berhasil ditambahkan.", data: itemBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}
