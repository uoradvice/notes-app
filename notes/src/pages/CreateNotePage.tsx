import type { Note } from "../types.ts"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { mapNoteToDTO, parseTags } from "../utils.ts"
import { useNavigate } from "react-router"
import NoteForm, {
  type NoteFormValues,
} from "../components/NoteForm.tsx"

export default function CreateNotePage() {
  const { user } = useAuthContext()
  const navigate = useNavigate()

  const handleFormSubmit = (data: NoteFormValues) => {
    const note = {
      authorId: user!.id,
      title: data.title.trim(),
      content: data.content.trim(),
      createdAt: new Date(),
      hidden: data.hidden,
      tags: parseTags(data.tags),
    } satisfies Omit<Note, "id">

    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapNoteToDTO(note)),
    }).then(() => {
      navigate("/notes")
    })
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-xl font-bold text-center">
        Create note
      </h1>
      <NoteForm
        submitLabel="Add note"
        onSubmit={handleFormSubmit}
      />
    </div>
  )
}
