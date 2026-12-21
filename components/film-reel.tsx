"use client"

import { useEffect, useRef } from "react"

/** Muted reel that loads and plays only while it is on screen. */
export default function FilmReel({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {})
        else video.pause()
      },
      { threshold: 0.4 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  return (
    <div className="film-frame">
      <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline controls preload="none" />
    </div>
  )
}
