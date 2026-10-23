import { Link } from "react-router"
import type { Note } from "../types.ts"

interface Props {
  note: Note
  onDelete: (id: string) => void
}

export default function NoteCard({
  note,
  onDelete,
}: Props) {
  return (
    <article
      className={`p-4 border rounded-md flex flex-col gap-2 ${note.hidden ? "opacity-50" : ""} `}
    >
      <div className="flex items-center justify-between gap-4">
        <Link
          className="text-lg font-bold hover:underline break-words"
          to={`/notes/${note.id}`}
        >
          {note.title}
        </Link>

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
            onClick={() => onDelete(note.id)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="flex gap-2 items-center flex-wrap">
        <p className="text-gray-600">
          {note.createdAt.toLocaleDateString()}
        </p>
        {note.tags.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {note.tags.map((tag) => (
              <span
                className="border rounded-md px-2 py-1 text-gray-600 "
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <p className="whitespace-pre-wrap break-words line-clamp-3">
        {note.content}
      </p>
    </article>
  )
}
