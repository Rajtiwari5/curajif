import { Instagram, Play, Layers, ArrowUpRight } from "lucide-react"
import { formatDate, igLink, type Update } from "@/lib/updates"

const themes = {
  navy: { bg: "bg-gradient-to-br from-navy-700 to-navy-900", text: "text-white", kicker: "bg-saffron-500 text-white", sub: "text-white/75", deco: "bg-saffron-500/30" },
  saffron: { bg: "bg-gradient-to-br from-saffron-400 to-saffron-600", text: "text-white", kicker: "bg-navy-800 text-white", sub: "text-white/85", deco: "bg-white/25" },
  teal: { bg: "bg-gradient-to-br from-teal-500 to-teal-700", text: "text-white", kicker: "bg-saffron-500 text-white", sub: "text-white/80", deco: "bg-white/20" },
  paper: { bg: "bg-gradient-to-br from-white to-navy-50", text: "text-navy-800", kicker: "bg-navy-700 text-white", sub: "text-slate-600", deco: "bg-saffron-200/60" },
  violet: { bg: "bg-gradient-to-br from-indigo-500 to-violet-700", text: "text-white", kicker: "bg-white/20 text-white", sub: "text-white/80", deco: "bg-sky-300/30" },
  dark: { bg: "bg-gradient-to-br from-slate-800 to-slate-950", text: "text-white", kicker: "bg-saffron-500 text-white", sub: "text-white/70", deco: "bg-saffron-500/25" },
} as const

/** A designed tile that echoes the Instagram post's own artwork and links to it. */
export default function PostCard({ post, compact = false }: { post: Update; compact?: boolean }) {
  const t = themes[post.poster.theme]
  return (
    <a
      href={igLink(post)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      aria-label={`${post.title} — open on Instagram`}
    >
      <div className={`relative overflow-hidden p-6 ${t.bg} ${compact ? "aspect-square" : "aspect-[4/5]"}`}>
        <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full blur-2xl ${t.deco}`} />
        <div className={`absolute -bottom-16 -left-10 h-44 w-44 rounded-full blur-2xl ${t.deco}`} />
        <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between">
            <span className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.kicker}`}>{post.poster.kicker}</span>
            <span className={`flex items-center gap-1 text-xs ${t.sub}`}>
              {post.kind === "reel" ? <Play className="h-4 w-4" /> : post.slides ? <Layers className="h-4 w-4" /> : null}
              {post.slides ? `${post.slides}` : null}
            </span>
          </div>
          <h3 className={`mt-auto text-[1.7rem] font-extrabold leading-[1.05] ${t.text}`}>{post.poster.headline}</h3>
          {post.poster.sub && <p className={`mt-2 text-sm font-medium ${t.sub}`}>{post.poster.sub}</p>}
          <div className={`mt-5 flex items-center gap-2 border-t pt-4 text-xs font-semibold ${post.poster.theme === "paper" ? "border-navy-100 text-navy-700" : "border-white/20 text-white/85"}`}>
            <img src="/CIF Logo Final.png" alt="" className="h-6 w-6 rounded-full bg-white object-contain p-0.5" />
            CURAJ Incubation Foundation
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-muted-foreground">
          {post.category} · {formatDate(post.date)}
        </p>
        <p className="mt-1.5 line-clamp-2 font-bold leading-snug text-navy-800">{post.title}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-navy-700 group-hover:text-saffron-600">
          <Instagram className="h-4 w-4" /> View on Instagram <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  )
}
