import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router"
import type { Note, NoteDTO } from "../types.ts"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { mapNoteFromDTO } from "../utils.ts"
import NoteNotFound from "../components/NoteNotFound.tsx"

export default function NoteViewPage() {
  const { id } = useParams()
  const { user } = useAuthContext()
  const navigate = useNavigate()
  const [note, setNote] = useState<Note | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch(`http://localhost:3000/notes/${id}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: NoteDTO | null) => {
        setNote(data ? mapNoteFromDTO(data) : null)
      })
      .catch((error) => {
        console.error("Failed to load note:", error)
        setNote(null)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id])

  const handleDelete = () => {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    }).then(() => navigate("/notes"))
  }

  if (isLoading) {
    return <p className="text-center">Loading note...</p>
  }

  if (!note || note.authorId !== user!.id) {
    return <NoteNotFound />
  }

  return (
    <article
      className={`flex flex-col gap-4 p-4 border rounded-md ${note.hidden ? "opacity-50" : ""}`}
    >
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-bold break-words">
          {note.title}
        </h1>

        <div className="flex gap-2 shrink-0">
          <Link
            className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
            to={`/notes/${note.id}/edit`}
          >
            Edit
          </Link>
          <button
            className="text-sm text-green-100 bg-red-400 p-2 rounded-md active:bg-red-600 hover:bg-red-500"
            type="button"
            onClick={handleDelete}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="flex gap-2 items-center flex-wrap">
        <p className="text-gray-600">
          {note.createdAt.toLocaleString()}
        </p>
        {note.hidden && (
          <span className="border rounded-md px-2 py-1 text-gray-600">
            hidden
          </span>
        )}
        {note.tags.map((tag) => (
          <span
            className="border rounded-md px-2 py-1 text-gray-600"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="whitespace-pre-wrap break-words">
        {note.content}
      </p>

      <div>
        <Link
          className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
          to="/notes"
        >
          Back to notes
        </Link>
      </div>
    </article>
  )
}
