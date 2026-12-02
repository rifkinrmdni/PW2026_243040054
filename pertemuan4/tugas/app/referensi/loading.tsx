export default function LoadingReferensi() {
  return (
    <div className="space-y-4">
      <p className="animate-pulse text-sm font-semibold text-stone-700">
        Sedang mengambil data referensi dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-28 animate-pulse rounded-2xl bg-stone-200/80" />
        ))}
      </div>
    </div>
  );
}
