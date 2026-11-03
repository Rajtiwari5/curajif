"use client"

import Link from "next/link"
import { Megaphone } from "lucide-react"
import { updates, formatDate, isOpen } from "@/lib/updates"

export default function NewsTickerSmooth() {
  // Open calls first, then the latest news — all sourced from @curaj_ifs.
  const items = [
    ...updates
      .filter((u) => isOpen(u) && u.highlights)
      .map((u) => ({
        text: `${u.title} — apply by ${formatDate(u.deadline!)}`,
        href: u.cta?.href ?? "/news",
        external: !!u.cta?.href.startsWith("http"),
        hot: true,
      })),
    { text: "CURAJ selected as a newly established BIRAC E-YUVA Centre", href: "/e-yuva", external: false, hot: false },
    ...updates
      .filter((u) => !u.deadline && u.id !== "Dd6E8V5E-RF")
      .slice(0, 4)
      .map((u) => ({ text: u.title, href: "/news", external: false, hot: false })),
  ]

  const loop = [...items, ...items]

  return (
    <div className="relative flex items-stretch overflow-hidden bg-navy-800 text-white">
      <div className="relative z-10 flex shrink-0 items-center gap-2 bg-saffron-500 px-3 text-xs font-bold uppercase tracking-wider sm:px-4">
        <Megaphone className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Latest</span>
      </div>

      <div className="group relative flex-1 overflow-hidden py-2.5">
        <div
          className="flex w-max items-center whitespace-nowrap [animation:marquee_60s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        >
          {loop.map((item, i) => {
            const content = (
              <span className="inline-flex items-center gap-2.5 text-sm font-medium">
                <span className={item.hot ? "h-1.5 w-1.5 rounded-full bg-saffron-400 animate-pulse" : "h-1.5 w-1.5 rounded-full bg-white/40"} />
                <span className="text-white/90 transition-colors hover:text-saffron-100">{item.text}</span>
              </span>
            )
            return (
              <span key={i} className="mx-6" aria-hidden={i >= items.length}>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" tabIndex={i >= items.length ? -1 : 0}>
                    {content}
                  </a>
                ) : (
                  <Link href={item.href} tabIndex={i >= items.length ? -1 : 0}>
                    {content}
                  </Link>
                )}
              </span>
            )
          })}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-navy-800 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-navy-800 to-transparent" />
      </div>
    </div>
  )
}
