import type {
  Note,
  NoteDTO,
  NoteFilters,
  FilterFn,
} from "../types"
import { useEffect, useState } from "react"
import NoteCard from "../components/NoteCard.tsx"
import { mapNoteFromDTO } from "../utils.ts"
import NoteFilterForm from "../components/NoteFilterForm.tsx"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { Link } from "react-router"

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
    fetch(
      `http://localhost:3000/notes?authorId=${user!.id}`
    )
      .then((res) => res.json())
      .then((data: NoteDTO[]) => {
        const tags = data.flatMap((note) => note.tags)
        setAllTags(Array.from(new Set(tags)).sort())
      })
      .catch((error) => {
        console.error("Failed to load tags:", error)
      })
  }, [refreshKey])

  const handleDelete = (id: string) => {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    }).then(() => setRefreshKey((key) => key + 1))
  }

  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">My notes</h1>
          <span className="bg-gray-100 px-2 py-1 rounded-md text-sm text-gray-600">
            {notes.length}
          </span>
        </div>

        <Link
          className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
          to="/notes/new"
        >
          Create Note
        </Link>
      </header>

      <NoteFilterForm
        onFilterChange={handleFilterChange}
        allTags={allTags}
      />

      <section className="flex flex-col gap-4">
        {isLoading ? (
          <p className="text-center text-gray-600">
            Loading notes...
          </p>
        ) : notes.length === 0 ? (
          <div className="flex flex-col items-center gap-1 p-4 border rounded-md">
            <h2 className="font-bold">No notes found</h2>
            <p className="text-gray-600">
              There are no notes matching your filters.
            </p>
          </div>
        ) : (
          notes.map((note) => (
            <Link
              to={`/notes/${note.id}`}
              className="text-lg font-bold hover:bg-gray-200 rounded-md"
            >
              <NoteCard
                key={note.id}
                note={note}
                onDelete={handleDelete}
              />
            </Link>
          ))
        )}
      </section>
    </div>
  )
}
