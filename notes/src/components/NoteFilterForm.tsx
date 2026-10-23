import { useState } from "react"
import type { FilterFn } from "../types.ts"

interface Props {
  onFilterChange: (filter: string, fn: FilterFn) => void
  allTags: string[]
}

const sortByCreatedAt =
  (order: "asc" | "desc"): FilterFn =>
  (params) => {
    params.set("_sort", "createdAt")
    params.set("_order", order)
  }

export default function NoteFilterForm({
  onFilterChange,
  allTags,
}: Props) {
  const [search, setSearch] = useState("")
  const [showHidden, setShowHidden] = useState(true)
  const [selectedTags, setSelectedTags] = useState<
    string[]
  >([])
  const [sortOrder, setSortOrder] = useState("newest")

  const handleSearchChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = e.target.value
    setSearch(value)
    onFilterChange("search", (params) => {
      const trimmed = value.trim()
      if (trimmed) {
        params.set("title_like", trimmed)
      }
    })
  }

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

  const handleTagsChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const tags = Array.from(
      e.target.selectedOptions,
      (option) => option.value
    )
    setSelectedTags(tags)
    onFilterChange("tags", (params) => {
      tags.forEach((tag) => params.append("tags_like", tag))
    })
  }

  const handleSortChange = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    const value = e.target.value
    setSortOrder(value)
    onFilterChange(
      "sort",
      sortByCreatedAt(value === "newest" ? "desc" : "asc")
    )
  }

  const handleReset = () => {
    setSearch("")
    setSelectedTags([])
    setSortOrder("newest")
    setShowHidden(true)

    onFilterChange("search", () => {})
    onFilterChange("tags", () => {})
    onFilterChange("sort", sortByCreatedAt("desc"))
    onFilterChange("showHidden", () => {})
  }

  return (
    <div className="my-4 flex gap-2 items-center">

      <div className="">
        <label className="" htmlFor="search">
          Search by title
        </label>

        <input
          id="search"
          className="bg-gray-100 p-2 rounded-md"
          type="text"
          placeholder="Enter title..."
          value={search}
          onChange={handleSearchChange}
        />
      </div>

      <div className="">
        <label className="" htmlFor="tags">
          Filter by tags
        </label>

        <select
          id="tags"
          className=""
          multiple
          value={selectedTags}
          onChange={handleTagsChange}
        >
          {allTags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>

        <p className="">
          Hold Ctrl (Windows/Linux) or Command (Mac) to
          select multiple tags.
        </p>
      </div>

      <div className="">
        <label className="" htmlFor="sortOrder">
          Sort by date
        </label>

        <select
          id="sortOrder"
          className=""
          value={sortOrder}
          onChange={handleSortChange}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <label className="bg-gray-100 p-2 rounded-md">
        <input
          type="checkbox"
          checked={showHidden}
          onChange={handleShowHiddenChange}
        />
        Show hidden notes
      </label>

      <button
        className=""
        type="button"
        onClick={handleReset}
      >
        Reset filters
      </button>
    </div>
  )
}
