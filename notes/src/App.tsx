import type { Note, NoteDTO, NoteFilters } from "./types"
import { useEffect, useState } from "react"
import NoteCard from "./NoteCard.tsx"
import CreateNoteForm from "./CreateNoteForm.tsx"
import { mapNoteFromDTO } from "./utils.ts"
import styles from "./styles/App.module.css"
import NoteFilterForm from "./NoteFilterForm.tsx"

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => params.set("_sort", "-createdAt")
  })

  const handleFilterChange = (
    filter: string,
    fn: (params: URLSearchParams) => void
  ) => {
    setFilters((prev) => ({ ...prev, [filter]: fn }))
  }

  console.log(filters)

  useEffect(() => {
    const params = new URLSearchParams()
    Object.values(filters).forEach((fn) => fn(params))
    const query = params.toString()
      ? `?${params.toString()}`
      : ""

    fetch(`http://localhost:3000/notes${query}`)
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        setNotes(data.map(mapNoteFromDTO))
      })
  }, [filters])

  const handleSubmit = (note: Omit<Note, "id">) => {
    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(note),
    })
      .then((res) => res.json())
      .then((note: NoteDTO) => {
        setNotes((currentNotes) => [
          mapNoteFromDTO(note),
          ...currentNotes,
        ])
      })
  }

  const handleDelete = (id: string) => {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    })
      .then(() => fetch("http://localhost:3000/notes"))
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        setNotes(data.map(mapNoteFromDTO))
      })
  }

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Notes app</p>
            <h1 className={styles.title}>My notes</h1>
          </div>

          <span className={styles.counter}>
            {notes.length}
          </span>
        </header>

        <CreateNoteForm onSubmit={handleSubmit} />
        <NoteFilterForm
          onFilterChange={handleFilterChange}
        />

        <section className={styles.notes}>
          {notes.length === 0 ? (
            <p className={styles.empty}>No notes yet</p>
          ) : (
            notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={handleDelete}
              />
            ))
          )}
        </section>
      </div>
    </main>
  )
}

export default App
