import type { NoteDTO, NoteFilters } from "./types.ts"
import { mapNoteFromDTO } from "./utils.ts"

const API_URL = import.meta.env.VITE_API_URL

const LIMIT = 2

export const fetchNotes = async ({
  signal,
  filters,
  page,
}: {
  filters: NoteFilters
  signal: AbortSignal
  page: number
}) => {
  const params = new URLSearchParams()

  params.set("_page", page.toString())
  params.set("_limit", LIMIT.toString())

  Object.values(filters).forEach((fn) => fn(params))

  const query = params.toString()
    ? `?${params.toString()}`
    : ""

  const response = await fetch(`${API_URL}/notes${query}`, {
    signal,
  })

  const data = (await response.json()) as NoteDTO[]

  const totalCount = Number(
    response.headers.get("X-Total-Count")
  )

  const nextPage =
    totalCount > 0
      ? page * LIMIT < totalCount
        ? page + 1
        : undefined
      : data.length === LIMIT
        ? page + 1
        : undefined

  return {
    data: data.map(mapNoteFromDTO),
    nextPage,
  }
}

export const fetchNote = async ({
  signal,
  id,
}: {
  id: string
  signal: AbortSignal
}) => {
  const data = await get<NoteDTO>(`/notes/${id}`, {
    signal,
  })

  return mapNoteFromDTO(data)
}

async function get<T>(
  url: string,
  { signal }: { signal: AbortSignal }
) {
  const response = await fetch(API_URL + url, { signal })
  return response.json() as Promise<T>
}
