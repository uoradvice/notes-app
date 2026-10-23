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
      className={`p-2 border rounded-md ${note.hidden ? "opacity-50" : ""} `}
    >
      <div className="">
        <h2 className="text-lg font-bold">{note.title}</h2>

        <button
          className=""
          type="button"
          onClick={() => onDelete(note.id)}
        >
          Delete
        </button>
      </div>

      <div className="flex gap-2 items-center ">
        <p>{note.createdAt.toLocaleDateString()}</p>
        {note.tags.length > 0 && (
          <div className="flex gap-2 ">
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
      <p>{note.content}</p>
    </article>
  )
}
