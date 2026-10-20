import { useState } from "react"
import type { Note } from "./types.ts"
import styles from "./styles/NoteFilterForm.module.css"

interface Props {
  onFilterChange: (
    filter: string,
    fn: (params: URLSearchParams) => void
  ) => void

  onTagsChange: (tags: string[]) => void

  notes: Note[]
}

export default function NoteFilterForm({
  onFilterChange,
  onTagsChange,
  notes,
}: Props) {
  const [search, setSearch] = useState("")
  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearch(e.target.value)
    onFilterChange("search", (params) => {
      const value = e.target.value.trim()
      if (value) {
        params.set("title:contains", value)
      }
    })
  }

  const [showHidden, setShowHidden] = useState(true)
  const handleShowHiddenChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const checked = e.target.checked
    setShowHidden(checked)
    onFilterChange("showHidden", (params) => {
      if (!checked) {
        params.set("hidden", "false")
      }
    })
  }

  const [selectedTags, setSelectedTags] = useState<
    string[]
  >([])

  const availableTags = Array.from(
    new Set(notes.flatMap((note) => note.tags))
  ).sort()

  const handleTagsChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const tags = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    )
    setSelectedTags(tags)
    onTagsChange(tags)
  }

  const [sortOrder, setSortOrder] = useState("newest")

  const handleSortChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value
    setSortOrder(value)
    onFilterChange("sort", (params) => {
      if (value === "newest") {
        params.set("_sort", "-createdAt")
      } else {
        params.set("_sort", "createdAt")
      }
    })
  }

  return (
    <div className={styles.form}>
      <h2 className={styles.title}>Filters</h2>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="search">
          Search by title
        </label>

        <input
          id="search"
          className={styles.input}
          type="text"
          placeholder="Enter title..."
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="tags">
          Filter by tags
        </label>

        <select
          id="tags"
          className={styles.select}
          multiple
          value={selectedTags}
          onChange={handleTagsChange}
        >
          {availableTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>

        <p className={styles.hint}>
          Hold Ctrl (Windows/Linux) or Command (Mac) to
          select multiple tags.
        </p>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="sortOrder">
          Sort by date
        </label>

        <select
          id="sortOrder"
          className={styles.select}
          value={sortOrder}
          onChange={handleSortChange}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={showHidden}
          onChange={handleShowHiddenChange}
        />
        Show hidden notes
      </label>

      <button
        className={styles.resetButton}
        type="button"
        onClick={() => {
          setSearch("")
          setSelectedTags([])
          setSortOrder("newest")
          setShowHidden(true)

          onFilterChange("search", () => {})
          onTagsChange([])
          onFilterChange("sort", (params) => {
            params.set("_sort", "-createdAt")
          })
          onFilterChange("showHidden", () => {})
        }}
      >
        Reset filters
      </button>
    </div>
  )
}
