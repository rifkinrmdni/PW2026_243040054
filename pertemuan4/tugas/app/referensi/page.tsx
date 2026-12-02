import Link from "next/link";

interface ProdukPublik {
  id: number;
  title: string;
  category: string;
  price: number;
  brand?: string;
}

interface ResponProduk {
  products: ProdukPublik[];
}

export default async function HalamanReferensiPage() {
  const res = await fetch("https://dummyjson.com/products?limit=6", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Gagal mengambil data katalog referensi dari API publik DummyJSON.");
  }

  const data = (await res.json()) as ResponProduk;
  const daftarProduk = data.products ?? [];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500">
            Server Component • API Publik Gratis
          </span>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-900">
            Referensi Perlengkapan &amp; Perangkat
          </h1>
          <p className="text-sm text-stone-600">
            Diambil langsung di Server Component dari{" "}
            <code className="rounded bg-stone-200/70 px-1.5 py-0.5 text-xs">
              dummyjson.com/products?limit=6
            </code>
          </p>
        </div>

        <Link
          href="/"
          className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-800 transition hover:bg-stone-50"
        >
          &larr; Kembali ke Inventaris
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarProduk.map((item) => (
          <Link
            key={item.id}
            href={`/referensi/${item.id}`}
            className="group rounded-2xl border border-stone-200 bg-white p-5 shadow-2xs transition hover:border-stone-400"
          >
            <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
              <span className="uppercase">{item.category}</span>
              <span>${item.price}</span>
            </div>
            <h2 className="mt-1.5 text-base font-bold text-stone-900 group-hover:underline">
              {item.title}
            </h2>
            <p className="mt-2 text-xs text-stone-600">
              {item.brand ? `Brand: ${item.brand} • ` : ""}Klik untuk lihat detail
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
