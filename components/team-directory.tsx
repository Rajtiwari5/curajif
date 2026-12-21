"use client"

import { useEffect, useRef, useState } from "react"
import { X, Mail } from "lucide-react"
import { PersonCard, initials } from "@/components/site-ui"

export interface Person {
  name: string
  role: string
  summary?: string
  bio?: string
  image?: string | null
  tags?: string[]
  email?: string | null
}

/** Grid of people; selecting one opens their full profile in a dialog. */
export default function TeamDirectory({ people, columns = 4 }: { people: Person[]; columns?: 3 | 4 }) {
  const [selected, setSelected] = useState<Person | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (selected && !el.open) el.showModal()
    if (!selected && el.open) el.close()
  }, [selected])

  const email = selected?.email?.includes("@") ? selected.email : null

  return (
    <>
      <div className={columns === 3 ? "g3" : "g4"}>
        {people.map((p) => (
          <div key={p.name} className="person-wrap">
            <PersonCard name={p.name} role={p.role} bio={p.summary} image={p.image} />
            <button
              type="button"
              className="person-open"
              aria-haspopup="dialog"
              aria-label={`View profile of ${p.name}`}
              onClick={() => setSelected(p)}
            >
              View profile
            </button>
          </div>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="profile"
        aria-labelledby="profile-name"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          // A click on the backdrop lands on the dialog element itself.
          if (e.target === dialog.current) setSelected(null)
        }}
      >
        {selected && (
          <div className="profile-in">
            <button type="button" className="profile-x" aria-label="Close profile" onClick={() => setSelected(null)}>
              <X size={18} />
            </button>
            <div className="profile-side">
              <div className="avatar">
                {initials(selected.name)}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {selected.image && <img src={selected.image} alt={selected.name} />}
              </div>
            </div>
            <div className="profile-body">
              <span className="role">{selected.role}</span>
              <h3 id="profile-name">{selected.name}</h3>
              {selected.bio && <p>{selected.bio}</p>}
              {selected.tags && selected.tags.length > 0 && (
                <div className="tags">
                  {selected.tags.map((t) => (
                    <span key={t} className="tag sm">
                      {t}
                    </span>
                  ))}
                </div>
              )}
              {email && (
                <a className="btn btn-outline sm noarrow" href={`mailto:${email}`}>
                  <Mail size={15} /> {email}
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
