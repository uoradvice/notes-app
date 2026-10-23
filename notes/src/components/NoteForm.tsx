import {
  useForm,
  type SubmitHandler,
} from "react-hook-form"
import { parseTags } from "../utils.ts"

export type NoteFormValues = {
  title: string
  content: string
  hidden: boolean
  tags: string
}

interface Props {
  defaultValues?: NoteFormValues
  submitLabel: string
  onSubmit: SubmitHandler<NoteFormValues>
}

export default function NoteForm({
  defaultValues,
  submitLabel,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<NoteFormValues>({
    mode: "onChange",
    defaultValues,
  })

  return (
    <form
      className="flex flex-col gap-4 max-w-xl mx-auto"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="title">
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
          <p className="text-red-500 text-sm">
            {errors.title.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="content">
          Content
        </label>

        <textarea
          id="content"
          className="bg-gray-100 p-2 rounded-md min-h-40"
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
          <p className="text-red-500 text-sm">
            {errors.content.message}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor="tags">
          Tags
        </label>

        <input
          id="tags"
          className="bg-gray-100 p-2 rounded-md"
          type="text"
          placeholder="work, study, ideas"
          {...register("tags", {
            validate: (value) => {
              return parseTags(value).length > 5
                ? "You can only add up to 5 tags"
                : true
            },
          })}
        />

        <p className="text-sm text-gray-600">
          Separate tags with commas. Maximum 5 tags.
        </p>

        {errors.tags && (
          <p className="text-red-500 text-sm">
            {errors.tags.message}
          </p>
        )}
      </div>

      <label className="flex items-center gap-2">
        <input type="checkbox" {...register("hidden")} />
        Hidden note
      </label>

      <button
        className="bg-gray-100 p-2 rounded-md active:bg-gray-300 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
        type="submit"
        disabled={!isValid}
      >
        {submitLabel}
      </button>
    </form>
  )
}
