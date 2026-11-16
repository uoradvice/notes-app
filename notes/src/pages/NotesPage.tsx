import type { Note, NoteFilters, FilterFn } from "../types"

import { useEffect, useState } from "react"
import NoteCard from "../components/NoteCard.tsx"
import NoteFilterForm from "../components/NoteFilterForm.tsx"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { Link } from "react-router"
import {
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import { fetchNotes } from "../api.ts"

export default function NotesPage() {
  const { user } = useAuthContext()
  const queryClient = useQueryClient()

  const [allTags, setAllTags] = useState<string[]>([])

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
    setFilters((prev) => ({ ...prev, [filter]: fn }))
  }

  const {
    isLoading,
    error,
    data: notes = [],
    refetch,
  } = useQuery<Note[]>({
    queryKey: ["notes"],
    queryFn: ({ signal }) =>
      fetchNotes({ signal, filters }),
  })

  useEffect(() => {
    refetch()
  }, [filters, refetch])

  if (isLoading) return <div>Loading...</div>

  if (error) {
    return <div>Error: {error.message}</div>
  }

  const handleDelete = async (id: string) => {
    const res = await fetch(
      `http://localhost:3000/notes/${id}`,
      {
        method: "DELETE",
      }
    )

    if (!res.ok) {
      throw new Error("Failed to delete note")
    }

    await queryClient.invalidateQueries({
      queryKey: ["notes"],
    })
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
        {notes.length === 0 ? (
          <div className="flex flex-col items-center gap-1 p-4 border rounded-md">
            <h2 className="font-bold">No notes found</h2>

            <p className="text-gray-600">
              There are no notes matching your filters.
            </p>
          </div>
        ) : error ? (
          <div>Error: {error.massage}</div>
        ) : (
          notes.map((note) => (
            <Link
              key={note.id}
              to={`/notes/${note.id}`}
              className="text-lg font-bold hover:bg-gray-200 rounded-md"
            >
              <NoteCard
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
