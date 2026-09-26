import type {Note} from "./types"
import styles from "./NoteCard.module.css"

interface Props {
    note: Note
    onDelete: (id: string) => void
}

export default function NoteCard({note, onDelete}: Props) {
    return (
        <article className={styles.container}>
            <div className={styles.top}>
                <h2 className={styles.title}>{note.title}</h2>

                <button
                    className={styles.deleteButton}
                    type="button"
                    onClick={() => onDelete(note.id)}
                >
                    Delete
                </button>
            </div>

            <div className={styles.row}>
                <p className={styles.noMargin}>
                    {note.createdAt.toLocaleDateString()}
                </p>

                <p className={styles.noMargin}>
                    {note.hidden ? "Hidden" : "Visible"}
                </p>
            </div>

            <p className={styles.content}>
                {note.content}
            </p>

            {note.tags.length > 0 && (
                <div className={styles.tags}>
                    {note.tags.map((tag) => (
                        <span className={styles.tag} key={tag}>
                            #{tag}
                        </span>
                    ))}
                </div>
            )}
        </article>
    )
}
