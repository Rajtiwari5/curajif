"use client"

import { useMemo, useState } from "react"
import { Search, Calendar, ArrowUpRight, Trophy, Megaphone, Presentation, Users2, Sparkles, Newspaper } from "lucide-react"
import Image from "next/image"
import { updates, formatDate, INSTAGRAM_URL, postImage, type UpdateCategory } from "@/lib/updates"

const meta: Record<UpdateCategory, { icon: typeof Trophy; tone: string }> = {
  Opportunity: { icon: Sparkles, tone: "bg-emerald-50 text-emerald-700" },
  Achievement: { icon: Trophy, tone: "bg-amber-50 text-amber-700" },
  Event: { icon: Presentation, tone: "bg-sky-50 text-sky-700" },
  Outreach: { icon: Users2, tone: "bg-violet-50 text-violet-700" },
  Announcement: { icon: Megaphone, tone: "bg-navy-50 text-navy-700" },
  "In the news": { icon: Newspaper, tone: "bg-rose-50 text-rose-700" },
}

export default function NewsGrid() {
  const [category, setCategory] = useState<"All" | UpdateCategory>("All")
  const [q, setQ] = useState("")

  const categories = ["All", ...Array.from(new Set(updates.map((u) => u.category)))] as const

  const filtered = useMemo(
    () =>
      updates.filter(
        (u) =>
          (category === "All" || u.category === category) &&
          (u.title + " " + u.summary).toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [category, q],
  )

  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Newsroom</p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">Latest from CIF@CURAJ</h2>
          <p className="mt-4 text-lg text-slate-600">Workshops, fellowships, achievements and announcements.</p>
        </div>

        <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-4 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search news</span>
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search updates…"
              className="h-11 w-full rounded-full border bg-white pl-11 pr-4 text-sm outline-none ring-navy-200 focus:ring-2"
            />
          </label>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`h-11 whitespace-nowrap rounded-full px-4 text-sm font-semibold transition ${
                  category === c ? "bg-navy-700 text-white" : "border bg-white text-slate-600 hover:bg-navy-50"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((u, i) => {
            const { icon: Icon, tone } = meta[u.category]
            return (
              <a
                key={u.id}
                href={`https://www.instagram.com/${u.kind}/${u.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  i === 0 && category === "All" && !q ? "lg:col-span-2" : ""
                }`}
              >
                {u.image && (
                  <div className={`relative overflow-hidden bg-slate-100 ${i === 0 && category === "All" && !q ? "aspect-[2/1]" : "aspect-[16/10]"}`}>
                    <Image src={postImage(u)} alt="" fill aria-hidden sizes="320px" className="scale-110 object-cover opacity-60 blur-xl" />
                    <Image src={postImage(u)} alt={u.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${tone}`}>
                    <Icon className="h-3.5 w-3.5" /> {u.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" /> {formatDate(u.date)}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold leading-snug text-navy-800 group-hover:text-navy-600">{u.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{u.summary}</p>
                {u.highlights && (
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-700">
                    {u.highlights.map((h) => (
                      <li key={h}>• {h}</li>
                    ))}
                  </ul>
                )}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy-700 group-hover:text-saffron-600">
                  View on Instagram <ArrowUpRight className="h-4 w-4" />
                </span>
                </div>
              </a>
            )
          })}
        </div>

        {filtered.length === 0 && <p className="mt-12 text-center text-slate-500">No updates match your search.</p>}

        <div className="mt-12 text-center">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-navy-700 px-7 py-3 font-semibold text-navy-700 transition hover:bg-navy-700 hover:text-white"
          >
            See more on Instagram <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
