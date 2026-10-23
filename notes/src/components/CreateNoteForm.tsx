import type { Note } from "../types.ts"
import styles from "../styles/CreateNoteForm.module.css"
import {
  useForm,
  type SubmitHandler,
} from "react-hook-form"
import { useAuthContext } from "../hooks/useAuthContext.tsx"

interface Props {
  onSubmit: (note: Omit<Note, "id">) => void
}

type CreateNoteFormValues = {
  title: string
  content: string
  hidden: boolean
  tags: string
}

export default function CreateNoteForm({
  onSubmit,
}: Props) {
  const { user } = useAuthContext()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<CreateNoteFormValues>({
    mode: "onChange",
  })

  const handleFormSubmit: SubmitHandler<
    CreateNoteFormValues
  > = (data) => {
    onSubmit({
      authorId: user!.id,
      title: data.title.trim(),
      content: data.content.trim(),
      createdAt: new Date(),
      hidden: data.hidden,
      tags: data.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => !!tag),
    })
    reset()
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <div className={styles.field}>
        <label className={styles.label} htmlFor="title">
          Title
        </label>

        <input
          id="title"
          className={styles.input}
          type="text"
          placeholder="Enter note title"
          {...register("title", {
            validate: (value) => {
              return value.trim().length > 0
                ? true
                : "Title is required"
            },
          })}
        />

        {errors.title && (
          <p className={styles.error}>
            {errors.title.message}
          </p>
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
          {...register("content", {
            validate: (value) => {
              return value.trim().length > 0
                ? true
                : "Content is required"
            },
          })}
        />

        {errors.content && (
          <p className={styles.error}>
            {errors.content.message}
          </p>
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
          {...register("tags", {
            validate: (value) => {
              const tags = value
                .split(",")
                .map((tag) => tag.trim())
                .filter((tag) => !!tag)
              return tags.length > 5
                ? "You can only add up to 5 tags"
                : true
            },
          })}
        />

        <p className={styles.hint}>
          Separate tags with commas. Maximum 5 tags.
        </p>

        {errors.tags && (
          <p className={styles.error}>
            {errors.tags.message}
          </p>
        )}
      </div>

      <label className={styles.checkbox}>
        <input type="checkbox" {...register("hidden")} />
        Hidden note
      </label>

      <button
        className={styles.submitButton}
        type="submit"
        disabled={!isValid}
      >
        Add note
      </button>
    </form>
  )
}
