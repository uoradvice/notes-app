import type { Note, NoteDTO, NoteFilters } from "./types"
import { useEffect, useState } from "react"
import NoteCard from "./NoteCard.tsx"
import CreateNoteForm from "./CreateNoteForm.tsx"
import { mapNoteFromDTO } from "./utils.ts"
import styles from "./styles/App.module.css"
import NoteFilterForm from "./NoteFilterForm.tsx"

function App() {
  const [notes, setNotes] = useState<Note[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [selectedTags, setSelectedTags] = useState<
    string[]
  >([])

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => params.set("_sort", "-createdAt"),
  })

  const handleFilterChange = (
    filter: string,
    fn: (params: URLSearchParams) => void
  ) => {
    setIsLoading(true)
    setFilters((prev) => ({ ...prev, [filter]: fn }))
  }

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
      .catch((error) => {
        console.error("Failed to load notes:", error)
      })
      .finally(() => {
        setIsLoading(false)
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

  const visibleNotes =
    selectedTags.length === 0
      ? notes
      : notes.filter((note) =>
          selectedTags.every((tag) =>
            note.tags.includes(tag)
          )
        )

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <header className={styles.header}>
          <div>
            <p className={styles.subtitle}>Notes app</p>
            <h1 className={styles.title}>My notes</h1>
          </div>

          <span className={styles.counter}>
            {visibleNotes.length}
          </span>
        </header>

        <CreateNoteForm onSubmit={handleSubmit} />
        <NoteFilterForm
          onFilterChange={handleFilterChange}
          onTagsChange={setSelectedTags}
          notes={notes}
        />

        <section className={styles.notes}>
          {isLoading ? (
            <p className={styles.empty}>Loading notes...</p>
          ) : visibleNotes.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No notes found</h2>
              <p>
                There are no notes matching your filters.
              </p>
            </div>
          ) : (
            visibleNotes.map((note) => (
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
