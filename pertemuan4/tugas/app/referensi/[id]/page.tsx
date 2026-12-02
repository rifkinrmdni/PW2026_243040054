import Link from "next/link";
import { notFound } from "next/navigation";

interface DetailProduk {
  id?: number;
  title?: string;
  description?: string;
  category?: string;
  price?: number;
  brand?: string;
  stock?: number;
  warrantyInformation?: string;
}

interface DetailReferensiProps {
  params: Promise<{ id: string }>;
}

export default async function DetailReferensiPage({ params }: DetailReferensiProps) {
  const { id } = await params;
  const numericId = Number(id);

  if (!Number.isInteger(numericId) || numericId <= 0) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/products/${numericId}`, {
    cache: "no-store",
  });

  if (res.status === 404 || !res.ok) {
    notFound();
  }

  const produk = (await res.json()) as DetailProduk;

  if (!produk || typeof produk.id !== "number" || produk.id !== numericId || !produk.title) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <Link href="/referensi" className="text-sm font-medium text-stone-700 underline">
          &larr; Kembali ke Referensi Katalog
        </Link>
      </div>

      <article className="space-y-4 rounded-2xl border border-stone-200 bg-white p-6 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-stone-500">
          <span className="uppercase">{produk.category ?? "Umum"}</span>
          {typeof produk.price === "number" && <span>Harga Acuan: ${produk.price}</span>}
        </div>
        <h1 className="text-2xl font-bold text-stone-900">{produk.title}</h1>
        <p className="text-sm leading-relaxed text-stone-600">{produk.description}</p>

        <div className="grid gap-3 border-t border-stone-100 pt-4 text-xs text-stone-700 sm:grid-cols-3">
          <div>
            <span className="block text-stone-400">Brand</span>
            <strong className="text-stone-900">{produk.brand || "Tidak disebutkan"}</strong>
          </div>
          <div>
            <span className="block text-stone-400">Stok API</span>
            <strong className="text-stone-900">{produk.stock ?? "-"}</strong>
          </div>
          <div>
            <span className="block text-stone-400">Garansi</span>
            <strong className="text-stone-900">{produk.warrantyInformation || "-"}</strong>
          </div>
        </div>
      </article>
    </div>
  );
}
