import {useState} from "react"
import type {FormEvent} from "react"
import type {Note} from "./types"
import styles from "./CreateNoteForm.module.css"

interface Props {
    onSubmit: (note: Note) => void
}

export default function CreateNoteForm({onSubmit}: Props) {
    const [title, setTitle] = useState("")
    const [titleError, setTitleError] = useState("")

    const [content, setContent] = useState("")
    const [contentError, setContentError] = useState("")

    const [hidden, setHidden] = useState(false)

    const [tags, setTags] = useState("")
    const [tagsError, setTagsError] = useState("")

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const currentTitle = title.trim()
        const currentContent = content.trim()

        setTitleError("")
        setContentError("")
        setTagsError("")

        let hasError = false

        if (currentTitle.length === 0) {
            setTitleError("Title is required")
            hasError = true
        }

        if (currentContent.length === 0) {
            setContentError("Content is required")
            hasError = true
        }

        const currentTags = tags
            .split(",")
            .map((tag) => tag.trim())
            .filter((tag) => !!tag)

        if (currentTags.length > 5) {
            setTagsError("You can only add 5 tags")
            hasError = true
        } else if (currentTags.length < 1) {
            setTagsError("You must add at least 1 tag");
            hasError = true
        }

        if (hasError) {
            return
        }

        const note: Note = {
            id: Date.now().toString(),
            title: currentTitle,
            content: currentContent,
            createdAt: new Date(),
            hidden,
            tags: currentTags,
        }

        onSubmit(note)

        setTitle("")
        setTitleError("")

        setContent("")
        setContentError("")

        setHidden(false)

        setTags("")
        setTagsError("")
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
                <label className={styles.label} htmlFor="title">
                    Title
                </label>

                <input
                    id="title"
                    className={styles.input}
                    type="text"
                    placeholder="Enter note title"
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value)
                        setTitleError("")
                    }}
                />

                {titleError && (
                    <p className={styles.error}>{titleError}</p>
                )}
            </div>

            <div className={styles.field}>
                <label className={styles.label} htmlFor="content">
                    Content
                </label>

                <textarea
                    id="content"
                    className={styles.textarea}
                    placeholder="Enter note content"
                    value={content}
                    onChange={(e) => {
                        setContent(e.target.value)
                        setContentError("")
                    }}
                />

                {contentError && (
                    <p className={styles.error}>{contentError}</p>
                )}
            </div>

            <div className={styles.field}>
                <label className={styles.label} htmlFor="tags">
                    Tags
                </label>

                <input
                    id="tags"
                    className={styles.input}
                    type="text"
                    placeholder="work, study, ideas"
                    value={tags}
                    onChange={(e) => {
                        setTags(e.target.value)
                        setTagsError("")
                    }}
                />

                <p className={styles.hint}>
                    Separate tags with commas. Maximum 5 tags.
                </p>

                {tagsError && (
                    <p className={styles.error}>{tagsError}</p>
                )}
            </div>

            <label className={styles.checkbox}>
                <input
                    type="checkbox"
                    checked={hidden}
                    onChange={(e) => setHidden(e.target.checked)}
                />
                Hidden note
            </label>

            <button className={styles.submitButton} type="submit">
                Add note
            </button>
        </form>
    )
}
