import { Link } from "react-router"

export default function NoteNotFound() {
  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <h2 className="text-lg font-bold">Note not found</h2>
      <p className="text-gray-600">
        This note does not exist or you do not have access
        to it.
      </p>
      <Link
        className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
        to="/notes"
      >
        Back to notes
      </Link>
    </div>
  )
}
