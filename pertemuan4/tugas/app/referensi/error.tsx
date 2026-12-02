"use client";

export default function ErrorReferensi({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
      <h2 className="text-lg font-bold text-red-800">Gagal Memuat Referensi</h2>
      <p className="mt-1 text-sm text-red-600">{error.message}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 cursor-pointer rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
