import { Instagram, ArrowUpRight } from "lucide-react"
import { instagramFeed, INSTAGRAM_URL, INSTAGRAM_HANDLE, formatDate } from "@/lib/updates"

export default function InstagramFeed() {
  return (
    <section className="py-20 md:py-24">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 text-white shadow-lg">
              <Instagram className="h-7 w-7" />
            </span>
            <div>
              <h2 className="text-3xl font-extrabold text-navy-800 md:text-4xl">Life at CIF@CURAJ</h2>
              <p className="mt-1 text-lg text-slate-600">
                Posts and reels from <span className="font-semibold text-navy-700">{INSTAGRAM_HANDLE}</span>
              </p>
            </div>
          </div>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-navy-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
          >
            Follow on Instagram <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 scrollbar-hide md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-3">
          {instagramFeed.map((post) => (
            <div
              key={post.id}
              className="relative w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-lg sm:w-[60%] md:w-auto"
            >
              {/* Fallback shown until (or if) Instagram's embed loads */}
              <a
                href={`https://www.instagram.com/${post.kind}/${post.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute inset-0 flex flex-col justify-end bg-gradient-to-br from-navy-50 via-white to-saffron-50 p-6"
              >
                <Instagram className="mb-auto h-8 w-8 text-navy-200" />
                <span className="text-xs font-semibold text-saffron-600">
                  {post.kind === "reel" ? "Reel" : "Post"} · {formatDate(post.date)}
                </span>
                <span className="mt-1 text-lg font-bold leading-snug text-navy-800">{post.title}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy-700">
                  Open on Instagram <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
              <iframe
                src={`https://www.instagram.com/${post.kind}/${post.id}/embed/`}
                title={post.title}
                loading="lazy"
                className="relative block h-[560px] w-full"
                scrolling="no"
                allowTransparency
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
