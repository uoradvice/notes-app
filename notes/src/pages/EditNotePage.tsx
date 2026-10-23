import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import type { Note, NoteDTO } from "../types.ts"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { mapNoteFromDTO, parseTags } from "../utils.ts"
import NoteForm, {
  type NoteFormValues,
} from "../components/NoteForm.tsx"
import NoteNotFound from "../components/NoteNotFound.tsx"

export default function EditNotePage() {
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

  const handleFormSubmit = (data: NoteFormValues) => {
    fetch(`http://localhost:3000/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.title.trim(),
        content: data.content.trim(),
        hidden: data.hidden,
        tags: parseTags(data.tags),
      }),
    }).then(() => {
      navigate(`/notes/${id}`)
    })
  }

  if (isLoading) {
    return <p className="text-center">Loading note...</p>
  }

  if (!note || note.authorId !== user!.id) {
    return <NoteNotFound />
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold text-center">
        Edit note
      </h1>
      <NoteForm
        defaultValues={{
          title: note.title,
          content: note.content,
          hidden: note.hidden,
          tags: note.tags.join(", "),
        }}
        submitLabel="Save changes"
        onSubmit={handleFormSubmit}
      />
    </div>
  )
}
