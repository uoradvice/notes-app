import type { Note } from "../types.ts"
import {
  useForm,
  type SubmitHandler,
} from "react-hook-form"
import { useAuthContext } from "../hooks/useAuthContext.tsx"
import { mapNoteToDTO } from "../utils.ts"
import { useNavigate } from "react-router"

type CreateNoteFormValues = {
  title: string
  content: string
  hidden: boolean
  tags: string
}

export default function CreateNotePage() {
  const { user } = useAuthContext()
  const navigate = useNavigate()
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
    const note = {
      authorId: user!.id,
      title: data.title.trim(),
      content: data.content.trim(),
      createdAt: new Date(),
      hidden: data.hidden,
      tags: data.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter((tag) => !!tag),
    } satisfies Omit<Note, "id">

    fetch("http://localhost:3000/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(mapNoteToDTO(note)),
    }).then(() => {
      // setRefreshKey((key) => key + 1)
      reset()
      navigate("/notes")
    })
  }

  return (
    <form
      className="flex flex-col items-center"
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <div className="">
        <label className="" htmlFor="title">
          Title
        </label>

        <input
          id="title"
          className="bg-gray-100 p-2 rounded-md"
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
          <p className="text-red-500">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="">
        <label className="" htmlFor="content">
          Content
        </label>

        <textarea
          id="content"
          className="bg-gray-100 p-2 rounded-md"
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
          <p className="text-red-500">
            {errors.content.message}
          </p>
        )}
      </div>

      <div className="">
        <label className="" htmlFor="tags">
          Tags
        </label>

        <input
          id="tags"
          className="bg-gray-100 p-2 rounded-md "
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

        <p className="">
          Separate tags with commas. Maximum 5 tags.
        </p>

        {errors.tags && (
          <p className="text-red-500">
            {errors.tags.message}
          </p>
        )}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("hidden")} />
        Hidden note
      </label>

      <button
        className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200"
        type="submit"
        disabled={!isValid}
      >
        Add note
      </button>
    </form>
  )
}
