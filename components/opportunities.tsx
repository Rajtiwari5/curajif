import Link from "next/link"
import { ArrowRight, CalendarClock, CheckCircle2, Trophy, Megaphone, Users2, Presentation, Newspaper } from "lucide-react"
import Image from "next/image"
import SmartLink from "@/components/smart-link"
import { updates, formatDate, isOpen, igLink, postImage, type Update } from "@/lib/updates"

const categoryIcon = {
  Opportunity: Megaphone,
  Achievement: Trophy,
  Event: Presentation,
  Outreach: Users2,
  Announcement: Megaphone,
  "In the news": Newspaper,
} as const

function OpportunityCard({ u }: { u: Update }) {
  const open = isOpen(u)
  const isCall = !!u.deadline
  return (
    <article
      className={`relative flex flex-col overflow-hidden rounded-3xl border p-7 transition hover:-translate-y-0.5 hover:shadow-xl ${
        open ? "border-saffron-100 bg-gradient-to-br from-saffron-50 via-white to-white" : "bg-white"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span
          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${
            open ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${open ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
          {open ? "Applications open" : isCall ? "Applications closed" : u.category}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <CalendarClock className="h-3.5 w-3.5" />
          {isCall ? `${open ? "Apply by" : "Closed"} ${formatDate(u.deadline!)}` : formatDate(u.date)}
        </span>
      </div>

      <h3 className="mt-5 text-xl font-bold text-navy-800 md:text-2xl">{u.title}</h3>
      <p className="mt-2 leading-relaxed text-slate-600">{u.summary}</p>

      {u.highlights && (
        <ul className="mt-5 space-y-2.5">
          {u.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2.5 text-sm font-medium text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-saffron-500" />
              {h}
            </li>
          ))}
        </ul>
      )}

      {(u.cta || !isCall) && (
        <SmartLink
          href={u.cta?.href ?? igLink(u)}
          className={`mt-7 inline-flex w-fit items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
            open ? "bg-navy-700 text-white hover:bg-navy-800" : "border text-navy-700 hover:bg-navy-50"
          }`}
        >
          {u.cta?.label ?? (u.kind === "reel" ? "Watch the reel" : "View the post")} <ArrowRight className="h-4 w-4" />
        </SmartLink>
      )}
    </article>
  )
}

export default function Opportunities() {
  // Two feature cards: open calls first, then the latest highlighted updates.
  const calls = [
    ...updates.filter((u) => isOpen(u) && u.highlights),
    ...updates.filter((u) => !u.deadline && u.highlights),
  ].slice(0, 2)
  const recent = updates.filter((u) => !u.deadline && !calls.includes(u)).slice(0, 5)

  return (
    <section id="opportunities" className="scroll-mt-24 bg-slate-50 py-20 md:py-24">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">What&apos;s happening</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy-800 md:text-4xl">Opportunities &amp; latest updates</h2>
            <p className="mt-3 max-w-2xl text-lg text-slate-600">
              Fellowships, openings and milestones from the CIF@CURAJ community — straight from our Instagram.
            </p>
          </div>
          <Link href="/news" className="inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-saffron-600">
            All news <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_1fr_0.95fr]">
          {calls.map((u) => (
            <OpportunityCard key={u.id} u={u} />
          ))}

          <aside className="rounded-3xl bg-navy-800 p-7 text-white">
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-400">Recent activity</h3>
            <ol className="mt-5 space-y-5">
              {recent.map((u) => {
                const Icon = categoryIcon[u.category]
                return (
                  <li key={u.id}>
                    <a
                      href={igLink(u)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex gap-3"
                    >
                      {u.image ? (
                        <span className="relative mt-0.5 h-12 w-12 shrink-0 overflow-hidden rounded-xl ring-1 ring-white/15">
                          <Image src={postImage(u)} alt="" fill sizes="48px" className="object-cover object-top" />
                        </span>
                      ) : (
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-saffron-400">
                          <Icon className="h-4 w-4" />
                        </span>
                      )}
                      <span>
                        <span className="block text-xs text-white/55">
                          {u.category} · {formatDate(u.date)}
                        </span>
                        <span className="mt-0.5 block text-sm font-semibold leading-snug text-white/90 group-hover:text-saffron-100">
                          {u.title}
                        </span>
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  )
}
