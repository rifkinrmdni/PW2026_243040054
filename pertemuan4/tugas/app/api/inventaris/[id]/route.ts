import { NextRequest, NextResponse } from "next/server";
import { getSemuaInventaris, setSemuaInventaris } from "@/lib/inventarisStore";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const numericId = Number(id);
  const item = getSemuaInventaris().find((m) => m.id === numericId);

  if (!item) {
    return NextResponse.json(
      { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: item }, { status: 200 });
}

export async function PATCH(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const numericId = Number(id);
  const item = getSemuaInventaris().find((m) => m.id === numericId);

  if (!item) {
    return NextResponse.json(
      { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (typeof body.tersedia === "boolean") {
      item.tersedia = body.tersedia;
    }

    if (typeof body.jumlah === "number") {
      if (!Number.isFinite(body.jumlah) || body.jumlah <= 0) {
        return NextResponse.json(
          { pesan: "Jumlah barang harus lebih dari 0." },
          { status: 400 }
        );
      }
      item.jumlah = Math.floor(body.jumlah);
    }

    return NextResponse.json(
      { pesan: "Data inventaris berhasil diperbarui.", data: item },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: "Format JSON tidak valid." }, { status: 400 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  const numericId = Number(id);
  const daftar = getSemuaInventaris();
  const ada = daftar.some((m) => m.id === numericId);

  if (!ada) {
    return NextResponse.json(
      { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaInventaris(daftar.filter((m) => m.id !== numericId));

  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
