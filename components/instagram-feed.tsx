import { Instagram, ArrowUpRight } from "lucide-react"
import PostCard from "@/components/post-card"
import { instagramFeed, INSTAGRAM_URL, INSTAGRAM_HANDLE } from "@/lib/updates"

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
                Latest posts and reels from <span className="font-semibold text-navy-700">{INSTAGRAM_HANDLE}</span>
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

        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 scrollbar-hide sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {instagramFeed.map((post) => (
            <div key={post.id} className="w-[78%] shrink-0 snap-center sm:w-auto">
              <PostCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
