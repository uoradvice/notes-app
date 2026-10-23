import type { Note, NoteDTO } from "./types.ts"

export function mapNoteFromDTO(note: NoteDTO): Note {
  return {
    id: note.id,
    authorId: note.authorId,
    title: note.title,
    content: note.content,
    createdAt: new Date(note.createdAt),
    hidden: note.hidden,
    tags: note.tags,
  }
}

export function mapNoteToDTO(
  note: Omit<Note, "id">
): Omit<NoteDTO, "id"> {
  return {
    ...note,
    createdAt: note.createdAt.toISOString(),
  }
}

export function parseTags(value: string): string[] {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => !!tag)
}
