import type {Note, NoteDTO} from "./types"
import {useEffect, useState} from "react";
import NoteCard from "./NoteCard.tsx"
import CreateNoteForm from "./createNoteForm.tsx";
import {mapNoteFromDTO} from "./utils.ts";

function App() {
    const [notes, setNotes] = useState<Note[]>([])


    useEffect(() => {
        fetch("http://localhost:3000/notes")
            .then((res) => res.json())
            .then((data: NoteDTO[]) => setNotes(data.map(mapNoteFromDTO)),
            )
    }, [])

    const handleSubmit = (note: Note) => {
        fetch("http://localhost:3000/notes", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(note)
        })
            .then(res => res.json())
            .then((note: NoteDTO) =>
                setNotes([
                    ...notes,
                    mapNoteFromDTO(note)
                ])
            )
    }

    return (
        <div>
            <h1>hello world</h1>
            <CreateNoteForm onSubmit={handleSubmit}/>
            {notes.map((note) => (
                <NoteCard key={note.id} note={note}/>
            ))}
        </div>
    )
}

export default App
