"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowUp } from "lucide-react"

/** Blocks that rise into place as they scroll into view. */
const REVEAL = [
  ".sec .head",
  ".sec .card",
  ".sec .person-wrap",
  ".sec .media",
  ".sec .poster",
  ".sec .prose",
  ".sec .info",
  ".sec .form",
  ".sec .journey",
  ".sec .stats",
  ".sec .statement",
  ".sec .leader",
  ".sec .fellow",
  ".sec .feature",
  ".sec .pf-cell",
  ".sec .film-frame",
  ".tl li",
  ".logos > div",
  ".facts > div",
  ".headlines li",
  ".nlist li",
  ".doc",
].join(", ")
/** Anything inside one of these is revealed with its parent, not on its own. */
const REVEAL_PARENT =
  ".card, .person-wrap, .prose, .stats, .journey, .nlist, .headlines, .feature, .info, .leader, .fellow, .doc, .form, .pf-cell, .poster"

/** Animate "52+", "₹7.95 Cr+" or "83%" up from zero, keeping prefix, suffix and grouping. */
function countUp(el: HTMLElement) {
  const match = el.textContent?.match(/^(\D*)(\d[\d,]*\.?\d*)(.*)$/)
  if (!match) return
  const [, prefix, raw, suffix] = match
  const target = parseFloat(raw.replace(/,/g, ""))
  // Leave years alone: counting up to "2009" reads as a glitch.
  if (!suffix && target >= 1900 && target <= 2100) return
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0
  const grouped = raw.includes(",")
  const final = el.textContent ?? ""
  const start = performance.now()
  const duration = 1600
  const fmt = (n: number) => (grouped ? Math.round(n).toLocaleString("en-IN") : n.toFixed(decimals))
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - p, 4)
    el.textContent = p < 1 ? `${prefix}${fmt(target * eased)}${suffix}` : final
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  // Background tabs throttle animation frames; make sure the real value lands.
  window.setTimeout(() => (el.textContent = final), duration + 400)
}

/**
 * Site-wide motion: scroll reveal, stat counters, parallax, reading-progress bar and a
 * back-to-top button. Mounted once in the root layout; re-scans the page after every navigation.
 */
export default function ScrollFx() {
  const pathname = usePathname()
  const bar = useRef<HTMLElement>(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || !("IntersectionObserver" in window)) return

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("in")
          reveal.unobserve(entry.target)
        }),
      { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
    )
    const counters = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.querySelectorAll<HTMLElement>("b").forEach(countUp)
          counters.unobserve(entry.target)
        }),
      { threshold: 0.35 },
    )

    // Wait a frame so the new route's markup is in the document.
    const timer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.parentElement?.closest(REVEAL_PARENT)) return
        // Content already on screen stays put; hiding it would cause a flash.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
        const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0
        el.style.setProperty("--rv-d", `${Math.min(index % 4, 3) * 120}ms`)
        el.classList.add("rv")
        reveal.observe(el)
      })
      document.querySelectorAll<HTMLElement>(".stats, .facts").forEach((el) => counters.observe(el))
    }, 60)

    return () => {
      window.clearTimeout(timer)
      reveal.disconnect()
      counters.disconnect()
    }
  }, [pathname])

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
      setShowTop(y > 900)
      if (reduce) return
      // Layers drift against the scroll, measured from their frame so they never leave it.
      for (const el of document.querySelectorAll<HTMLElement>("[data-parallax]")) {
        const frameBox = (el.parentElement ?? el).getBoundingClientRect()
        if (frameBox.bottom < 0 || frameBox.top > vh) continue
        const speed = parseFloat(el.dataset.parallax ?? "0.1")
        const offset = (vh / 2 - (frameBox.top + frameBox.height / 2)) * speed
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])

  return (
    <>
      <div className="progress" aria-hidden="true">
        <i ref={bar} />
      </div>
      <button
        type="button"
        className={`totop${showTop ? " show" : ""}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={18} strokeWidth={1.75} />
      </button>
    </>
  )
}
