"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { ArrowUp } from "lucide-react"

/** Blocks that fade up as they scroll into view. */
const REVEAL =
  ".sec .head, .sec .card, .sec .person, .sec .media, .sec .prose, .sec .info, .sec .form, .sec .journey, .stats, .notice, .tl li, .logos > div"
/** Anything inside one of these is revealed with its parent, not on its own. */
const REVEAL_PARENT = ".card, .person, .prose, .notice, .stats, .journey, .nlist"

/** Animate "52+", "₹7.95 Cr+" or "83%" up from zero, keeping prefix and suffix. */
function countUp(el: HTMLElement) {
  const match = el.textContent?.match(/^(\D*)(\d[\d,]*\.?\d*)(.*)$/)
  if (!match) return
  const [, prefix, raw, suffix] = match
  const target = parseFloat(raw.replace(/,/g, ""))
  // Leave years alone: counting up to "2009" reads as a glitch.
  if (!suffix && target >= 1900 && target <= 2100) return
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0
  const final = el.textContent ?? ""
  const start = performance.now()
  const duration = 1200
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - p, 3)
    el.textContent = p < 1 ? `${prefix}${(target * eased).toFixed(decimals)}${suffix}` : final
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  // Background tabs throttle animation frames; make sure the real value lands.
  window.setTimeout(() => (el.textContent = final), duration + 400)
}

/**
 * Site-wide motion: scroll reveal, stat counters, reading-progress bar,
 * compact header on scroll and a back-to-top button. Mounted once in the
 * root layout; re-scans the page after every navigation.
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
      { threshold: 0.05, rootMargin: "0px 0px -6% 0px" },
    )
    const counters = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.querySelectorAll<HTMLElement>("b").forEach(countUp)
          counters.unobserve(entry.target)
        }),
      { threshold: 0.4 },
    )

    // Wait a frame so the new route's markup is in the document.
    const timer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.parentElement?.closest(REVEAL_PARENT)) return
        // Content already on screen stays put; hiding it would cause a flash.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
        const index = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0
        el.style.setProperty("--rv-d", `${Math.min(index, 5) * 110}ms`)
        el.classList.add("rv")
        reveal.observe(el)
      })
      document.querySelectorAll<HTMLElement>(".stats").forEach((el) => counters.observe(el))
    }, 60)

    return () => {
      window.clearTimeout(timer)
      reveal.disconnect()
      counters.disconnect()
    }
  }, [pathname])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
      document.querySelector(".hdr")?.classList.toggle("stuck", y > 40)
      setShowTop(y > 700)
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
        <ArrowUp size={18} strokeWidth={2} />
      </button>
    </>
  )
}
