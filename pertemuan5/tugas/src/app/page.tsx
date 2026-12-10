import Link from "next/link";
import { createTask, deleteTask, getTasks, updateTask } from "./actions";

interface HomePageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  // Mengambil parameter pencarian (?q=...) dari URL
  const resolvedParams = await searchParams;
  const keyword = resolvedParams.q || "";

  // Memanggil fungsi READ langsung dari Server Component
  const tasks = await getTasks(keyword);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 py-10 px-4">
      <main className="max-w-2xl mx-auto space-y-6">
        {/* HEADER IDENTITAS */}
        <header className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">
            Daftar Tugas Mahasiswa (To-Do List)
          </h1>
          <p className="text-sm text-gray-600">
            Rifki Nurohmat Ramadani (243040054) — Praktikum Web
          </p>
        </header>

        {/* FORMULIR CREATE (TAMBAH TUGAS BARU) */}
        <form
          action={createTask}
          className="space-y-4 border border-gray-200 p-5 rounded-xl bg-white shadow-sm"
        >
          <h2 className="font-semibold text-base text-gray-800">
            Tambah Tugas Baru
          </h2>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Judul Tugas
            </label>
            <input
              type="text"
              name="title"
              placeholder="Contoh: Mengerjakan Tugas"
              required
              className="w-full border border-gray-300 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Mata Kuliah
            </label>
            <input
              type="text"
              name="course"
              placeholder="Contoh: Praktikum Web"
              required
              className="w-full border border-gray-300 p-2.5 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gray-900 text-white py-2.5 px-4 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer"
          >
            Simpan Tugas
          </button>
        </form>

        {/* FORMULIR PENCARIAN (PRISMA CONTAINS) */}
        <form
          method="GET"
          className="flex gap-2 items-center border border-gray-200 p-3 rounded-xl bg-white shadow-sm"
        >
          <input
            type="text"
            name="q"
            defaultValue={keyword}
            placeholder="Cari judul tugas atau mata kuliah..."
            className="flex-1 border border-gray-300 p-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-900"
          />
          <button
            type="submit"
            className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 cursor-pointer"
          >
            Cari
          </button>
          {keyword && (
            <Link
              href="/"
              className="text-xs text-gray-600 underline px-2 hover:text-gray-900"
            >
              Reset
            </Link>
          )}
        </form>

        {/* DAFTAR TUGAS (READ, UPDATE, & DELETE) */}
        <section className="space-y-3">
          <div className="flex justify-between items-center">
            <h2 className="font-semibold text-base text-gray-800">
              Daftar Tugas Tersimpan
            </h2>
            <span className="text-xs bg-gray-200 text-gray-700 px-2.5 py-1 rounded-full font-medium">
              {tasks.length} tugas
            </span>
          </div>

          {tasks.length === 0 ? (
            <div className="border border-dashed border-gray-300 p-8 rounded-xl text-center bg-white">
              <p className="text-sm text-gray-500">
                {keyword
                  ? `Tidak ada tugas dengan kata kunci "${keyword}".`
                  : "Belum ada tugas di database. Tambahkan tugas pertamamu di atas."}
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div
                key={task.id}
                className="border border-gray-200 p-4 rounded-xl bg-white shadow-sm space-y-3"
              >
                {/* FORMULIR UPDATE (UBAH TUGAS & STATUS SELESAI) */}
                <form action={updateTask} className="space-y-2.5">
                  <input type="hidden" name="id" value={task.id} />

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer">
                      <input
                        type="checkbox"
                        name="isDone"
                        defaultChecked={task.isDone}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <span
                        className={
                          task.isDone
                            ? "text-green-600 font-semibold"
                            : "text-amber-600 font-semibold"
                        }
                      >
                        {task.isDone ? "Selesai" : "Belum Selesai"}
                      </span>
                    </label>

                    <span className="text-xs text-gray-400">
                      {new Date(task.createdAt).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  <input
                    type="text"
                    name="title"
                    defaultValue={task.title}
                    required
                    className={`w-full font-semibold border-b border-gray-200 pb-1 text-sm focus:outline-none ${
                      task.isDone
                        ? "line-through text-gray-400"
                        : "text-gray-900"
                    }`}
                  />

                  <input
                    type="text"
                    name="course"
                    defaultValue={task.course}
                    required
                    className="w-full text-xs text-gray-700 border border-gray-200 p-2 rounded-lg"
                  />

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 cursor-pointer"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                </form>

                {/* FORMULIR DELETE (HAPUS TUGAS) */}
                <form action={deleteTask}>
                  <input type="hidden" name="id" value={task.id} />
                  <button
                    type="submit"
                    className="text-red-600 text-xs underline hover:text-red-800 cursor-pointer"
                  >
                    Hapus Tugas
                  </button>
                </form>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
