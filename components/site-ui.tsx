import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { fellowships } from "@/lib/updates"

/** Building blocks shared by the page routes. Styles live in app/site.css. */

export function Shell({ children }: { children: React.ReactNode }) {
  return <main id="main">{children}</main>
}

export function SectionHead({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string
  title: string
  text?: string
  children?: React.ReactNode
}) {
  return (
    <div className="head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {children}
    </div>
  )
}

export function Checks({ items }: { items: string[] }) {
  return (
    <ul className="checks">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

export function Ico({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="ico" aria-hidden="true">
      <Icon strokeWidth={1.7} />
    </div>
  )
}

export function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`media ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
    </div>
  )
}

const initials = (name: string) =>
  name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.)\s+/, "")
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

export function PersonCard({
  name,
  role,
  bio,
  image,
  tags = [],
  row = false,
}: {
  name: string
  role: string
  bio?: string
  image?: string | null
  tags?: string[]
  row?: boolean
}) {
  return (
    <article className={`person${row ? " row" : ""}`}>
      <div className="avatar">
        {initials(name)}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {image && <img src={image} alt={name} loading="lazy" />}
      </div>
      <div className="body">
        <span className="role">{role}</span>
        <h3>{name}</h3>
        {bio && <p>{bio}</p>}
        {tags.length > 0 && (
          <div className="tags">
            {tags.map((t) => (
              <span key={t} className="tag sm">
                {t}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export interface Startup {
  name: string
  logo: string
  description: string
  category: string
  founded: string
  status: string
  link: string
}

export function StartupCard({ s }: { s: Startup }) {
  return (
    <article className="card">
      <div className="su-top">
        <div className="su-logo">
          {s.name[0]}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt="" loading="lazy" />
        </div>
        <span className={`tag ${s.status === "Series A" ? "green" : "amber"}`}>{s.status}</span>
      </div>
      <h3>{s.name}</h3>
      <div className="meta">
        <span>{s.category}</span>
        <span>&middot;</span>
        <span>Since {s.founded}</span>
      </div>
      <p>{s.description}</p>
      <a className="more visit" href={s.link} target="_blank" rel="noopener noreferrer">
        Visit website
      </a>
    </article>
  )
}

export function Fellowships() {
  return (
    <>
      <div className="g2">
        {fellowships.map((f) => (
          <article key={f.name} className="card">
            <span className="tag">
              {f.audience} &middot; {f.seats}
            </span>
            <h3>{f.name}</h3>
            <p>
              <strong>Who can apply:</strong> {f.eligibility}
            </p>
            <Checks items={f.perks} />
          </article>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: 18 }}>
        Figures as announced by CIF@CURAJ for the 2026 call. BIRAC&apos;s official guidelines on{" "}
        <a href="https://birac.nic.in/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
          birac.nic.in
        </a>{" "}
        are the final reference.
      </p>
    </>
  )
}

const supporters = [
  { src: "/Ministry_of_Science_and_Technology_India.svg", alt: "Department of Science & Technology" },
  { src: "/birac.png", alt: "BIRAC — Department of Biotechnology" },
  { src: "/MEIT.png", alt: "Ministry of Electronics & IT" },
  { src: "/curaj-banner.png", alt: "Central University of Rajasthan" },
]

export function SupporterLogos() {
  return (
    <div className="logos">
      {supporters.map((l) => (
        <div key={l.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={l.alt} loading="lazy" />
        </div>
      ))}
    </div>
  )
}

export function CtaBand() {
  return (
    <section className="cta">
      <div className="wrap">
        <div>
          <h2>Have an idea worth building?</h2>
          <p>Apply to CIF@CURAJ and get the support to take it to market.</p>
        </div>
        <div className="btns">
          <Link className="btn btn-white" href="/apply">
            Apply for incubation
          </Link>
          <Link className="btn btn-ghost" href="/submit-idea">
            Submit your idea
          </Link>
        </div>
      </div>
    </section>
  )
}
