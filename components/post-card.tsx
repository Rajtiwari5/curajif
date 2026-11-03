import Image from "next/image"
import { Instagram, Play, Layers, ArrowUpRight } from "lucide-react"
import { formatDate, igLink, postImage, type Update } from "@/lib/updates"

const themes = {
  navy: { bg: "bg-gradient-to-br from-navy-700 to-navy-900", text: "text-white", kicker: "bg-saffron-500 text-white", sub: "text-white/75", deco: "bg-saffron-500/30" },
  saffron: { bg: "bg-gradient-to-br from-saffron-400 to-saffron-600", text: "text-white", kicker: "bg-navy-800 text-white", sub: "text-white/85", deco: "bg-white/25" },
  teal: { bg: "bg-gradient-to-br from-teal-500 to-teal-700", text: "text-white", kicker: "bg-saffron-500 text-white", sub: "text-white/80", deco: "bg-white/20" },
  paper: { bg: "bg-gradient-to-br from-white to-navy-50", text: "text-navy-800", kicker: "bg-navy-700 text-white", sub: "text-slate-600", deco: "bg-saffron-200/60" },
  violet: { bg: "bg-gradient-to-br from-indigo-500 to-violet-700", text: "text-white", kicker: "bg-white/20 text-white", sub: "text-white/80", deco: "bg-sky-300/30" },
  dark: { bg: "bg-gradient-to-br from-slate-800 to-slate-950", text: "text-white", kicker: "bg-saffron-500 text-white", sub: "text-white/70", deco: "bg-saffron-500/25" },
} as const

/** Designed fallback tile used when a post has no saved image. */
function PosterTile({ post }: { post: Update }) {
  const t = themes[post.poster.theme]
  return (
    <div className={`absolute inset-0 p-6 ${t.bg}`}>
      <div className={`absolute -right-12 -top-12 h-40 w-40 rounded-full blur-2xl ${t.deco}`} />
      <div className="relative flex h-full flex-col">
        <span className={`w-fit rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${t.kicker}`}>{post.poster.kicker}</span>
        <h3 className={`mt-auto text-[1.7rem] font-extrabold leading-[1.05] ${t.text}`}>{post.poster.headline}</h3>
        {post.poster.sub && <p className={`mt-2 text-sm font-medium ${t.sub}`}>{post.poster.sub}</p>}
      </div>
    </div>
  )
}

/** A card showing the real Instagram post image, linking to the post. */
export default function PostCard({ post, compact = false }: { post: Update; compact?: boolean }) {
  const img = post.image
  // Tall posters fill the frame; wide photos / clippings sit whole over a blurred copy.
  const ratio = img ? img.h / img.w : 1
  const fill = ratio >= 1.15 || ratio < 0.7
  const src = postImage(post)

  return (
    <a
      href={igLink(post)}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
      aria-label={`${post.title} — open on Instagram`}
    >
      <div className={`relative overflow-hidden bg-slate-100 ${compact ? "aspect-square" : "aspect-[4/5]"}`}>
        {img ? (
          <>
            {!fill && (
              <Image src={src} alt="" fill aria-hidden sizes="320px" className="scale-110 object-cover opacity-70 blur-xl" />
            )}
            <Image
              src={src}
              alt={post.title}
              fill
              sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 300px"
              className={`transition duration-500 group-hover:scale-[1.03] ${fill ? "object-cover object-top" : "object-contain"}`}
            />
          </>
        ) : (
          <PosterTile post={post} />
        )}

        {/* badges */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3">
          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">
            {post.category}
          </span>
          {(post.kind === "reel" || post.slides) && (
            <span className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[11px] font-semibold text-white backdrop-blur">
              {post.kind === "reel" ? <Play className="h-3.5 w-3.5 fill-white" /> : <Layers className="h-3.5 w-3.5" />}
              {post.kind === "reel" ? "Reel" : post.slides}
            </span>
          )}
        </div>
        {post.kind === "reel" && (
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-navy-800 shadow-lg transition group-hover:scale-110">
            <Play className="ml-0.5 h-6 w-6 fill-navy-800" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-muted-foreground">{formatDate(post.date)}</p>
        <p className="mt-1.5 line-clamp-2 font-bold leading-snug text-navy-800">{post.title}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-navy-700 group-hover:text-saffron-600">
          <Instagram className="h-4 w-4" /> {post.kind === "reel" ? "Watch on Instagram" : "View on Instagram"}{" "}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </a>
  )
}
