import {useState} from "react";
import type {Note} from "./types"

interface Props {
    onSubmit: (note: Note) => void
}

export default function CreateNoteForm({onSubmit}: Props) {
    const [title, setTitle] = useState("")
    const [titleError, setTitleError] = useState("")

    const [content, setContent] = useState("")
    const [hidden, setHidden] = useState(false)

    const [tags, setTags] = useState<string>("")
    const [tagsError, setTagsError] = useState("");


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const currentTitle = title.trim()
        if (currentTitle.length === 0) {
            setTitleError("Title is required")
            return
        }

        const currantTags = tags
            .split(",")
            .map(tag => tag.trim())
            .filter(tag => !!tag)
        if (currantTags.length > 5){
            setTagsError("You can only add 5 tags")
            return
        }

        const note: Note = {
            id: Date.now().toString(),
            title,
            content: "",
            createdAt: new Date(),
            hidden: false,
            tags: currantTags
        }
        onSubmit(note)

        setTitle("")
        setTitleError("")

        setContent("")
        setHidden(false)

        setTags("")
        setTagsError("")

    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)}/>
                {titleError && <p>{titleError}</p>}
            </div>
            <div>
                <textarea placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)}></textarea>
            </div>
            <div>
                <input type="text" placeholder="Tags" value={tags}
                       onChange={(e) => setTags(e.target.value)}/>
                {tagsError && <p>{tagsError}</p>}
            </div>
            <div>
                <label>
                    <input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)}/>
                    Hidden
                </label>
            </div>
            <button type="submit">Add Note</button>
        </form>
    )
}