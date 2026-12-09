import { Suspense } from "react";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

const CATEGORIES = ["Umum", "Kuliah", "Pribadi"];

function getBadgeClass(category: string) {
  switch (category) {
    case "Kuliah":
      return "badge badge-kuliah";
    case "Pribadi":
      return "badge badge-pribadi";
    default:
      return "badge badge-umum";
  }
}

async function NotesList() {
  const notes = await getNotes();

  return (
    <section>
      <div className="section-header">
        <h2 className="card-title">Daftar Catatan Tersimpan</h2>
        <span className="count-pill">{notes.length} catatan</span>
      </div>

      {notes.length === 0 ? (
        <div className="empty-state">
          Belum ada catatan di database. Tambahkan catatan pertamamu di atas.
        </div>
      ) : (
        <div className="notes-list">
          {notes.map((note) => (
            <div key={note.id} className="card">
              <div className="note-top">
                <span className={getBadgeClass(note.category)}>
                  {note.category}
                </span>

                <form action={deleteNote.bind(null, note.id)}>
                  <button type="submit" className="btn btn-danger">
                    Hapus
                  </button>
                </form>
              </div>

              <form
                action={updateNote.bind(null, note.id)}
                className="form-group"
                style={{ gap: "12px" }}
              >
                <input
                  type="text"
                  name="title"
                  defaultValue={note.title}
                  required
                  className="input-field input-title"
                />

                <select
                  name="category"
                  defaultValue={note.category}
                  className="input-field"
                >
                  {CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <textarea
                  name="content"
                  defaultValue={note.content}
                  required
                  rows={3}
                  className="input-field"
                />

                <div className="card-actions">
                  <button type="submit" className="btn btn-blue">
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="page-wrapper">
      <div className="container">
        <header className="header">
          <h1>Catatan Praktikum</h1>
          <p>Next.js + Prisma + Supabase</p>
        </header>

        <form action={createNote} className="card">
          <h2 className="card-title">Tambah Catatan Baru</h2>

          <div className="form-group">
            <label className="form-label">Judul</label>
            <input
              type="text"
              name="title"
              placeholder="Judul catatan..."
              required
              className="input-field"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Kategori</label>
            <select name="category" defaultValue="Umum" className="input-field">
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Isi Catatan</label>
            <textarea
              name="content"
              placeholder="Tulis isi catatan di sini..."
              required
              rows={3}
              className="input-field"
            />
          </div>

          <button type="submit" className="btn btn-dark">
            Simpan Catatan
          </button>
        </form>

        <Suspense fallback={<p className="form-label">Memuat daftar catatan...</p>}>
          <NotesList />
        </Suspense>
      </div>
    </main>
  );
}
