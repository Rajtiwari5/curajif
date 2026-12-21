"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

const steps = [
  {
    title: "Pre-incubation",
    text: "Validate the idea through design thinking, mentoring, proposal writing and early market checks.",
    href: "/programs/workshops",
    link: "Workshops & training",
    image: "/media/session.webp",
    alt: "Students at an innovation session in the CURAJ auditorium",
  },
  {
    title: "Prototype development",
    text: "Build and test in the university's fabrication lab, biotechnology lab and research facilities.",
    href: "/facilities",
    link: "See the facilities",
    image: "/media/expo.webp",
    alt: "Startup expo and poster session at CURAJ",
  },
  {
    title: "Mentoring network",
    text: "Faculty from 36 departments, industry experts and founders guide teams at every stage.",
    href: "/team",
    link: "Meet the mentors",
    image: "/media/banner-group.webp",
    alt: "Participants at the National Symposium on Startup & Entrepreneurship",
  },
  {
    title: "Incubation & funding",
    text: "Grants, fellowships and investor access through DST, BIRAC and partner networks.",
    href: "/programs/funding",
    link: "Funding support",
    image: "/media/memento.webp",
    alt: "Recognising innovators at a CIF@CURAJ event",
  },
]

const INTERVAL = 6000

/** The four support stages as tabs. Advances on its own until the visitor takes over. */
export default function JourneySteps() {
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)
  const [paused, setPaused] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const root = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  // Only run the timer while the block is on screen.
  useEffect(() => {
    const el = root.current
    if (!el || !("IntersectionObserver" in window)) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || paused || !visible) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), INTERVAL)
    return () => window.clearTimeout(id)
  }, [active, auto, paused, visible])

  const select = (i: number) => {
    setAuto(false)
    setActive(i)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const delta = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0
    if (!delta) return
    e.preventDefault()
    const next = (active + delta + steps.length) % steps.length
    select(next)
    tabs.current[next]?.focus()
  }

  const step = steps[active]

  return (
    <div
      ref={root}
      className="journey"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="journey-tabs" role="tablist" aria-label="How we support founders" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {steps.map((s, i) => (
          <button
            key={s.title}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`journey-tab-${i}`}
            aria-selected={i === active}
            aria-controls="journey-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => select(i)}
          >
            <span className="n">0{i + 1}</span>
            <span>
              <b>{s.title}</b>
              <span className="d">
                <span>
                  <i>{s.text}</i>
                </span>
              </span>
            </span>
            {i === active && auto && (
              <i className="journey-bar" style={{ animationPlayState: paused || !visible ? "paused" : "running" }} />
            )}
          </button>
        ))}
      </div>

      <div className="journey-panel" role="tabpanel" id="journey-panel" aria-labelledby={`journey-tab-${active}`}>
        {/* key restarts the reveal each time the stage changes */}
        <div className="journey-body" key={active}>
          <figure className="media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={step.image} alt={step.alt} />
          </figure>
          <div className="journey-foot">
            <span>
              Stage 0{active + 1} / 0{steps.length}
            </span>
            <Link className="more" href={step.href}>
              {step.link}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
