import { Link, useNavigate, useParams } from "react-router"
import type { Note } from "../types.ts"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { mapNoteFromDTO } from "../utils.ts"
import NoteNotFound from "../components/NoteNotFound.tsx"
import { useQuery } from "@tanstack/react-query"

const localeRu = new Intl.Locale("ru-RU")

export default function NoteViewPage() {
  const { id } = useParams()
  const {
    isLoading,
    error,
    data: note,
  } = useQuery<Note>({
    queryKey: ["note", id],
    queryFn: ({ signal }) =>
      new Promise((resolve) =>
        setTimeout(resolve, 3000)
      ).then(() =>
        fetch(`http://localhost:3000/notes/${id}`, {
          signal,
        })
          .then((res) => res.json())
          .then(mapNoteFromDTO)
      ),
    staleTime: 1000 * 60 * 5,
  })
  const { user } = useAuthContext()
  const navigate = useNavigate()

  if (isLoading) {
    return <p className="text-center">Loading note...</p>
  }

  if (error) {
    return (
      <div className="flex flex-col gap-2">
        <p className="text-lg text-center text-red-700 ">
          {" "}
          Error: {error.message}
        </p>
        <button>
          <Link
            to="/notes"
            className="text-center bg-gray-100 p-2 rounded-md hover:bg-gray-200"
          >
            Back to notes
          </Link>
        </button>
      </div>
    )
  }

  if (!note) return

  const handleDelete = () => {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "DELETE",
    }).then(() => navigate("/notes"))
  }

  if (!note || note.authorId !== user!.id) {
    return <NoteNotFound />
  }

  return (
    <article className={`flex flex-col gap-4 p-4 `}>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold break-words">
          {note.title}
        </h1>

        <div className="flex gap-2 shrink-0">
          <Link
            className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
            to="/notes"
          >
            Back to notes
          </Link>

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

      <div className="flex gap-2 items-center flex-wrap ">
        <p className="text-gray-500">
          {note.createdAt.toLocaleString(localeRu)}
        </p>
        {note.hidden && (
          <span className="border rounded-md px-2 py-1 text-gray-600">
            hidden
          </span>
        )}
        {note.tags.map((tag) => (
          <span
            className="border rounded-md px-2 py-1 text-gray-500"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="whitespace-pre-wrap break-words bg-gray-200 rounded-md p-2 shadow-md">
        {note.content}
      </p>
    </article>

)
}