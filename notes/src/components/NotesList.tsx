import { useEffect } from "react"
import { useInfiniteQuery } from "@tanstack/react-query"
import type { NoteFilters } from "../types.ts"
import { fetchNotes } from "../api.ts"
import { Link } from "react-router"
import NoteCard from "./NoteCard.tsx"

interface Props {
  filters: NoteFilters
}

export default function NotesList({
  filters,
}: Props) {
  const {
    isLoading,
    error,
    data: notes,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["notes"],
    queryFn: ({ signal, pageParam }) =>
      fetchNotes({
        signal,
        filters,
        page: pageParam,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.nextPage
    },
  })

  useEffect(() => {
    refetch()
  }, [filters, refetch])

  if (isLoading) {
    return <div>Loading...</div>
  }

  if (error) {
    return <div>Error: {error.message}</div>
  }

  if (
    !notes ||
    notes.pages.every((page) => page.data.length === 0)
  ) {
    return (
      <div className="flex flex-col items-center gap-1 p-4 border rounded-md">
        <h2 className="font-bold">No notes found</h2>
        <p className="text-gray-600">
          There are no notes matching your filters.
        </p>
      </div>
    )
  }
  return (
    <>
      {notes!.pages.flatMap((page) =>
        page.data.map((note) => (
          <Link
            key={note.id}
            to={`/notes/${note.id}`}
            className="text-lg font-bold hover:bg-gray-200 rounded-md"
          >
            <NoteCard note={note} />
          </Link>
        ))
      )}
      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          className="bg-gray-100 p-2 rounded-md hover:bg-gray-200 disabled:opacity-20"
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </button>
      )}
    </>
  )
}
