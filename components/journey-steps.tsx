"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Lightbulb, Wrench, Users, IndianRupee } from "lucide-react"

const steps = [
  {
    icon: Lightbulb,
    title: "Pre-incubation",
    text: "Validate ideas through design thinking, mentoring and proposal support.",
    href: "/programs/workshops",
    link: "Workshops & training",
    image: "/img13.jpeg",
    alt: "Session at the CURAJ auditorium",
  },
  {
    icon: Wrench,
    title: "Prototype development",
    text: "Build and test in the university's labs and research facilities.",
    href: "/facilities",
    link: "See our facilities",
    image: "/img14.jpg",
    alt: "Startup expo and poster session at CURAJ",
  },
  {
    icon: Users,
    title: "Mentoring network",
    text: "Faculty from 36 departments, industry experts and founders at every stage.",
    href: "/team",
    link: "Meet the mentors",
    image: "/img2.jpg",
    alt: "National Symposium on Startup & Entrepreneurship",
  },
  {
    icon: IndianRupee,
    title: "Incubation & funding",
    text: "Grants, fellowships and investor access through DST, BIRAC and partners.",
    href: "/programs/funding",
    link: "Funding support",
    image: "/img7.jpg",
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

  useEffect(() => {
    if (!auto || paused) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % steps.length), INTERVAL)
    return () => window.clearTimeout(id)
  }, [active, auto, paused])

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
  const Icon = step.icon

  return (
    <div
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
            <span className="num">0{i + 1}</span>
            <span>{s.title}</span>
            {i === active && auto && (
              <i className="journey-bar" style={{ animationPlayState: paused ? "paused" : "running" }} />
            )}
          </button>
        ))}
      </div>

      <div className="journey-panel" role="tabpanel" id="journey-panel" aria-labelledby={`journey-tab-${active}`}>
        {/* key restarts the fade each time the step changes */}
        <div className="journey-body" key={active}>
          <div className="media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={step.image} alt={step.alt} />
          </div>
          <div className="journey-text">
            <div className="ico" aria-hidden="true">
              <Icon strokeWidth={1.7} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <Link className="more" href={step.href}>
              {step.link}
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
