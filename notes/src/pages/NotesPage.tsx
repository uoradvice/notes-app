import type {
  Note,
  NoteDTO,
  NoteFilters,
  FilterFn,
} from "../types"
import { useEffect, useState } from "react"
import NoteCard from "../components/NoteCard.tsx"
import CreateNoteForm from "../components/CreateNoteForm.tsx"
import { mapNoteFromDTO, mapNoteToDTO } from "../utils.ts"
import styles from "../styles/App.module.css"
import NoteFilterForm from "../components/NoteFilterForm.tsx"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
// import { Navigate } from "react-router"

export default function NotesPage() {
  const { user } = useAuthContext()
  const [notes, setNotes] = useState<Note[]>([])
  const [allTags, setAllTags] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [refreshKey, setRefreshKey] = useState(0)

  const [filters, setFilters] = useState<NoteFilters>({
    showHidden: () => {},
    sort: (params) => {
      params.set("_sort", "createdAt")
      params.set("_order", "desc")
    },
    tags: () => {},
    authorId: (params) => {
      params.set("authorId", user!.id)
    },
  })

  const handleFilterChange = (
    filter: string,
    fn: FilterFn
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
  }, [filters, refreshKey])

  useEffect(() => {
    fetch("http://localhost:3000/notes")
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        const tags = data.flatMap((note) => note.tags)
        setAllTags(Array.from(new Set(tags)).sort())
      })
      .catch((error) => {
        console.error("Failed to load tags:", error)
      })
  }, [refreshKey])

  const handleSubmit = (note: Omit<Note, "id">) => {
    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapNoteToDTO(note)),
    }).then(() => setRefreshKey((key) => key + 1))
  }

  const handleDelete = (id: string) => {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    }).then(() => setRefreshKey((key) => key + 1))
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
          allTags={allTags}
        />

        <section className={styles.notes}>
          {isLoading ? (
            <p className={styles.empty}>Loading notes...</p>
          ) : notes.length === 0 ? (
            <div className={styles.emptyState}>
              <h2>No notes found</h2>
              <p>
                There are no notes matching your filters.
              </p>
            </div>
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
