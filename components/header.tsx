"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { updates, INSTAGRAM_URL } from "@/lib/updates"

type Item = { href: string; label: string; desc: string }
type Entry = { label: string; href: string; children?: Item[] }

const NAV: Entry[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { href: "/about", label: "The foundation", desc: "Our story, objectives and milestones" },
      { href: "/team", label: "Leadership & team", desc: "Chairman, directors and faculty mentors" },
      { href: "/facilities", label: "Facilities", desc: "Fabrication lab, biotech lab and workspace" },
      { href: "/partners", label: "Partners", desc: "BIRAC, DBT, DST NIDHI and the wider ecosystem" },
      { href: "/careers", label: "Careers", desc: "Openings at the BIRAC E-YUVA Centre" },
    ],
  },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { href: "/programs", label: "All programs", desc: "Incubation tracks, mentoring and funding support" },
      { href: "/e-yuva", label: "BIRAC E-YUVA Centre", desc: "Fellowships and grants for young researchers" },
      { href: "/programs/workshops", label: "Workshops & training", desc: "Design thinking, proposals and business skills" },
      { href: "/programs/funding", label: "Funding support", desc: "Grants, fellowships and investor access" },
    ],
  },
  { label: "Startups", href: "/startups" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
]

const MOBILE = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/e-yuva", label: "E-YUVA Centre" },
  { href: "/startups", label: "Startups" },
  { href: "/news", label: "News & events" },
  { href: "/contact", label: "Contact" },
]

const MOBILE_SUB = [
  { href: "/team", label: "Team" },
  { href: "/facilities", label: "Facilities" },
  { href: "/partners", label: "Partners" },
  { href: "/careers", label: "Careers" },
  { href: "/submit-idea", label: "Submit an idea" },
]

const LATEST = updates.slice(0, 4)

const matches = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`))

export default function Header() {
  const pathname = usePathname() ?? "/"
  const [stuck, setStuck] = useState(false)
  const [away, setAway] = useState(false)
  const [menu, setMenu] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const [news, setNews] = useState(0)

  // Solid once the page scrolls; tucks away while reading down, returns on the way up.
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      setStuck(y > 24)
      if (Math.abs(y - last) > 8) {
        setAway(y > last && y > 520)
        last = y
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    setMenu(false)
    setOpen(null)
  }, [pathname])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => setNews((n) => (n + 1) % LATEST.length), 5000)
    return () => window.clearInterval(id)
  }, [])

  // The full-screen menu owns the page while it is open.
  useEffect(() => {
    if (!menu) return
    const root = document.documentElement
    root.style.overflow = "hidden"
    return () => {
      root.style.overflow = ""
    }
  }, [menu])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(null)
      setMenu(false)
    }
    const onClick = (e: MouseEvent) => {
      if (!(e.target as Element).closest?.(".nav")) setOpen(null)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("click", onClick)
    }
  }, [])

  const latest = LATEST[news]
  const cls = ["site-head", stuck && "stuck", away && !menu && !open && "away", menu && "menu"].filter(Boolean).join(" ")

  return (
    <>
      <header className={cls}>
        <div className="util">
          <div className="wrap">
            <p className="util-news">
              <b>Latest</b>
              <Link key={latest.id} href="/news">
                {latest.title}
              </Link>
            </p>
            <ul>
              <li>
                <a href="mailto:contact@curajif.in">contact@curajif.in</a>
              </li>
              <li>
                <a href="tel:+918890632934">+91 88906 32934</a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.curaj.ac.in/" target="_blank" rel="noopener noreferrer">
                  curaj.ac.in &#8599;
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hdr">
          <div className="wrap">
            <Link className="brand" href="/" aria-label="CURAJ Incubation Foundation, home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/CIF Logo Final.png" alt="" width={46} height={46} />
              <div>
                <b>CURAJ Incubation Foundation</b>
                <span>Central University of Rajasthan</span>
              </div>
            </Link>

            <nav aria-label="Main">
              <ul className="nav">
                {NAV.map((entry) => {
                  const on = matches(pathname, entry.href) || !!entry.children?.some((c) => matches(pathname, c.href))
                  if (!entry.children) {
                    return (
                      <li key={entry.label} className={on ? "on" : undefined}>
                        <Link href={entry.href} aria-current={pathname === entry.href ? "page" : undefined}>
                          {entry.label}
                        </Link>
                      </li>
                    )
                  }
                  const isOpen = open === entry.label
                  return (
                    <li key={entry.label} className={[on && "on", isOpen && "open"].filter(Boolean).join(" ") || undefined}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-haspopup="true"
                        onClick={() => setOpen(isOpen ? null : entry.label)}
                      >
                        {entry.label}
                        <span className="caret" aria-hidden="true" />
                      </button>
                      <div className="dd">
                        {entry.children.map((c) => (
                          <Link key={c.href} href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                            <b>{c.label}</b>
                            <small>{c.desc}</small>
                          </Link>
                        ))}
                      </div>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="hdr-act">
              <Link className="btn sm hdr-cta" href="/apply">
                Apply now
              </Link>
              <button
                type="button"
                className="burger"
                aria-expanded={menu}
                aria-controls="mnav"
                aria-label={menu ? "Close menu" : "Open menu"}
                onClick={() => setMenu((m) => !m)}
              >
                <i />
                <i />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div id="mnav" className={`mnav${menu ? " open" : ""}`} aria-hidden={!menu}>
        <ul className="mnav-main">
          {MOBILE.map((l, i) => (
            <li key={l.href} style={{ "--i": i } as React.CSSProperties}>
              <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined}>
                {l.label}
                <span>0{i + 1}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mnav-sub">
          {MOBILE_SUB.map((l, i) => (
            <li key={l.href} style={{ "--i": MOBILE.length + i } as React.CSSProperties}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="mnav-foot" style={{ "--i": MOBILE.length + MOBILE_SUB.length } as React.CSSProperties}>
          <Link className="btn btn-gold" href="/apply">
            Apply for incubation
          </Link>
          <p>
            <a href="mailto:contact@curajif.in">contact@curajif.in</a> &middot; <a href="tel:+918890632934">+91 88906 32934</a>
          </p>
        </div>
      </div>
    </>
  )
}
