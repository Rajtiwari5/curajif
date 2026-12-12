"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { updates } from "@/lib/updates"

type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] }

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { label: "About us", href: "/about" },
      { label: "Our team", href: "/team" },
      { label: "Facilities", href: "/facilities" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    label: "Programs",
    children: [
      { label: "Programs & services", href: "/programs" },
      { label: "BIRAC E-YUVA Centre", href: "/e-yuva" },
    ],
  },
  { label: "Startups", href: "/startups" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
]

const latest = updates.slice(0, 4)

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

export default function Header() {
  const pathname = usePathname() ?? "/"
  const [menuOpen, setMenuOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [tick, setTick] = useState(0)
  const [tickPaused, setTickPaused] = useState(false)

  // Rotate the latest headlines in the top bar; hold while hovered or focused.
  useEffect(() => {
    if (tickPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setTimeout(() => setTick((t) => (t + 1) % latest.length), 5000)
    return () => window.clearTimeout(id)
  }, [tick, tickPaused])

  // Close menus after navigating and on Escape.
  useEffect(() => {
    setMenuOpen(false)
    setOpenGroup(null)
  }, [pathname])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false)
        setOpenGroup(null)
      }
    }
    document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="topbar">
        <div className="wrap">
          <div
            className="tb-news"
            onMouseEnter={() => setTickPaused(true)}
            onMouseLeave={() => setTickPaused(false)}
            onFocus={() => setTickPaused(true)}
            onBlur={() => setTickPaused(false)}
          >
            <span className="tb-label">Latest</span>
            <Link key={tick} href="/news" className="tb-item">
              {latest[tick].title}
            </Link>
          </div>
          <ul>
            <li>
              <a href="mailto:contact@curajif.in">contact@curajif.in</a>
            </li>
            <li>
              <a href="tel:+918890632934">+91 88906 32934</a>
            </li>
            <li>
              <a href="https://www.curaj.ac.in/" target="_blank" rel="noopener noreferrer">
                Central University of Rajasthan &#8599;
              </a>
            </li>
          </ul>
        </div>
      </div>

      <header className="hdr">
        <div className="wrap">
          <Link className="brand" href="/" aria-label="CURAJ Incubation Foundation home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/CIF Logo Final.png" alt="" width={44} height={44} />
            <div>
              <b>CURAJ Incubation Foundation</b>
              <span>Central University of Rajasthan</span>
            </div>
          </Link>

          <nav aria-label="Primary">
            <ul className={`nav${menuOpen ? " open" : ""}`} id="nav">
              {NAV.map((item) => {
                if (item.children) {
                  const active = item.children.some((c) => isActive(pathname, c.href))
                  const open = openGroup === item.label
                  return (
                    <li
                      key={item.label}
                      className={`${active ? "on" : ""}${open ? " open" : ""}`}
                      onMouseLeave={() => setOpenGroup(null)}
                    >
                      <button type="button" aria-expanded={open} onClick={() => setOpenGroup(open ? null : item.label)}>
                        {item.label}
                      </button>
                      <ul className="dd">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} aria-current={pathname === c.href ? "page" : undefined}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                }
                const active = isActive(pathname, item.href!)
                return (
                  <li key={item.label} className={active ? "on" : undefined}>
                    <Link href={item.href!} aria-current={active ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="hdr-act">
            <Link className="btn btn-primary" href="/apply">
              Apply now
            </Link>
            <button
              className="burger"
              type="button"
              aria-label="Menu"
              aria-expanded={menuOpen}
              aria-controls="nav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
