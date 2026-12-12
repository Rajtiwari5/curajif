"use client"

import { useMemo, useState } from "react"
import { updates, formatDate, igLink, type UpdateCategory } from "@/lib/updates"
import { Checks } from "@/components/site-ui"

const categories: ("All" | UpdateCategory)[] = [
  "All",
  "Achievement",
  "Announcement",
  "Opportunity",
  "Outreach",
  "Event",
  "In the news",
]

/** Filterable, searchable list of every update in lib/updates.ts. */
export default function NewsList() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All")
  const [query, setQuery] = useState("")

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return updates.filter(
      (u) =>
        (category === "All" || u.category === category) &&
        (!q || `${u.title} ${u.summary} ${(u.highlights ?? []).join(" ")}`.toLowerCase().includes(q)),
    )
  }, [category, query])

  return (
    <>
      <div className="head">
        <div>
          <span className="eyebrow">Newsroom</span>
          <h2>All updates</h2>
        </div>
        <input
          className="search"
          type="search"
          placeholder="Search news"
          aria-label="Search news"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="filters" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      <p className="small muted" aria-live="polite" style={{ margin: "14px 0 6px" }}>
        {visible.length} {visible.length === 1 ? "update" : "updates"}
      </p>
      <ul className="nlist">
        {visible.map((u) => (
          <li key={u.id}>
            <time dateTime={u.date}>{formatDate(u.date)}</time>
            <div>
              <span className="tag">{u.category}</span>
              <h3>{u.title}</h3>
              <p>{u.summary}</p>
              {u.highlights && <Checks items={u.highlights} />}
              <a className="more" href={igLink(u)} target="_blank" rel="noopener noreferrer">
                View on Instagram
              </a>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
