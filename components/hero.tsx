"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play, Sparkles, BadgeCheck, CalendarClock } from "lucide-react"
import { updates, formatDate, isOpen } from "@/lib/updates"

const slides = [
  { image: "/img6.jpg", caption: "Founders and student innovators at CIF@CURAJ" },
  { image: "/img2.jpg", caption: "National Symposium on Startup & Entrepreneurship" },
  { image: "/img11.jpg", caption: "Innovation events at the CURAJ auditorium" },
  { image: "/WhatsApp Image 2025-08-25 at 15.18.33_0b161782.jpg", caption: "Showcasing innovation and startup ecosystems in India" },
  { image: "/img14.jpg", caption: "Startup expo and poster sessions" },
  { image: "/img7.jpg", caption: "Recognising our innovators" },
]

const stats = [
  { value: "52+", label: "Startups incubated" },
  { value: "₹7.95 Cr+", label: "Funding facilitated" },
  { value: "300+", label: "Ideas developed" },
  { value: "83%", label: "Success rate" },
]

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(true)
  const touchX = useRef<number | null>(null)
  const openCall = updates.find((u) => isOpen(u))

  useEffect(() => {
    if (!playing) return
    const t = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [playing])

  const go = (d: number) => setCurrent((p) => (p + d + slides.length) % slides.length)

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      {/* Campus backdrop */}
      <Image src="/admin-building.jpg" alt="" fill priority className="-z-20 object-cover opacity-30" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(242,140,24,0.22),transparent_45%),linear-gradient(110deg,#0A1430_15%,rgba(16,30,69,0.92)_55%,rgba(16,30,69,0.75))]" />

      <div className="container grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24">
        {/* Copy */}
        <div className="text-center lg:text-left">
          <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5 text-saffron-400" /> DST–NIDHI supported
            </span>
            <Link href="/e-yuva" className="inline-flex items-center gap-1.5 rounded-full border border-saffron-400/40 bg-saffron-500/15 px-3 py-1 text-xs font-semibold backdrop-blur transition hover:bg-saffron-500/25">
              <Sparkles className="h-3.5 w-3.5 text-saffron-400" /> New: BIRAC E-YUVA Centre →
            </Link>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.5rem]">
            Where bold ideas from Rajasthan become{" "}
            <span className="bg-gradient-to-r from-saffron-400 to-amber-200 bg-clip-text text-transparent">thriving startups</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/75 lg:mx-0">
            CURAJ Incubation Foundation at the Central University of Rajasthan backs students, researchers and regional
            founders with incubation, mentoring, funding access and prototyping support.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Button asChild size="lg" className="h-12 rounded-full bg-saffron-500 px-7 text-base font-semibold text-white hover:bg-saffron-600">
              <Link href="/apply">
                Apply for incubation <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-white/30 bg-white/5 px-7 text-base font-semibold text-white hover:bg-white/15 hover:text-white">
              <Link href="/submit-idea">Submit your idea</Link>
            </Button>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col bg-navy-900/60 px-4 py-4 backdrop-blur">
                <dt className="order-2 text-xs font-medium text-white/60">{s.label}</dt>
                <dd className="whitespace-nowrap text-2xl font-extrabold tracking-tight text-white lg:text-xl xl:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Gallery */}
        <div className="relative mx-auto mt-6 w-full max-w-xl lg:mt-0 lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-saffron-500/30 via-transparent to-sky-400/20 blur-2xl" />
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 shadow-2xl"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={onTouchEnd}
            aria-roledescription="carousel"
          >
            {slides.map((s, i) => (
              <Image
                key={s.image}
                src={s.image}
                alt={s.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
                priority={i === 0}
              />
            ))}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-5 pt-16">
              <p className="text-sm font-medium text-white/90">{slides[current].caption}</p>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrent(i)}
                      aria-label={`Show slide ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all ${i === current ? "w-7 bg-saffron-400" : "w-1.5 bg-white/50 hover:bg-white"}`}
                    />
                  ))}
                </div>
                <div className="flex gap-1.5">
                  {[
                    { onClick: () => go(-1), label: "Previous slide", icon: ChevronLeft },
                    { onClick: () => setPlaying((p) => !p), label: playing ? "Pause slideshow" : "Play slideshow", icon: playing ? Pause : Play },
                    { onClick: () => go(1), label: "Next slide", icon: ChevronRight },
                  ].map(({ onClick, label, icon: Icon }) => (
                    <button
                      key={label}
                      onClick={onClick}
                      aria-label={label}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/30"
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {openCall && (
            <Link
              href={openCall.cta?.href ?? "#opportunities"}
              className="group absolute -top-7 left-4 right-4 z-10 flex items-center gap-3 rounded-2xl bg-white p-4 text-navy-800 shadow-xl ring-1 ring-black/5 transition hover:-translate-y-0.5 sm:left-auto sm:right-6 sm:max-w-xs"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron-50 text-saffron-600">
                <CalendarClock className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-saffron-600">Now open</span>
                <span className="block truncate text-sm font-semibold">{openCall.title}</span>
                <span className="block text-xs text-muted-foreground">Apply by {formatDate(openCall.deadline!)}</span>
              </span>
              <ArrowRight className="ml-auto h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
