import type { NoteFilters, FilterFn } from "../types"

import { useState } from "react"
import NoteFilterForm from "../components/NoteFilterForm.tsx"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { Link } from "react-router"
import NotesList from "../components/NotesList.tsx"

export default function NotesPage() {
  const { user } = useAuthContext()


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



  return (
    <div className="flex flex-col gap-4">
      <header className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">My notes</h1>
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

      <NotesList filters={filters} />
    </div>
  )
}
