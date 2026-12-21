import { Fragment } from "react"
import Link from "next/link"
import type { LucideIcon } from "lucide-react"
import { fellowships, leadership, postImage, type Poster as PosterData, type Update } from "@/lib/updates"
import { teamMembers } from "@/lib/team"

/** Building blocks shared by the page routes. Styles live in app/site.css. */

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

export function Shell({ children }: { children: React.ReactNode }) {
  return <main id="main">{children}</main>
}

/** Splits a headline into words that rise out of a mask one after another. */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="w">
            <span style={{ "--i": start + i } as Vars}>{word}</span>
          </span>
        </Fragment>
      ))}
    </>
  )
}

export function SectionHead({
  eyebrow,
  title,
  text,
  children,
}: {
  eyebrow: string
  title: React.ReactNode
  text?: React.ReactNode
  children?: React.ReactNode
}) {
  const side = text || children
  return (
    <div className={`head${side ? "" : " solo"}`}>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {side && (
        <div className="head-side">
          {text && <p>{text}</p>}
          {children}
        </div>
      )}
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
      <Icon strokeWidth={1.5} />
    </div>
  )
}

export function Photo({
  src,
  alt,
  className = "",
  caption,
  position,
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  caption?: string
  position?: string
  eager?: boolean
}) {
  return (
    <figure className={`media ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} style={position ? { objectPosition: position } : undefined} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

/** Typographic stand-in for a post that has no saved image. */
export function Poster({ p, className = "", mini = false }: { p: PosterData; className?: string; mini?: boolean }) {
  return (
    <div className={`poster${mini ? " mini" : ""} ${className}`} aria-hidden="true">
      <small>{p.kicker}</small>
      <div>
        <b>{p.headline}</b>
        {p.sub && <span>{p.sub}</span>}
      </div>
    </div>
  )
}

/** The post's saved image, or its poster when there is none. */
export function Thumb({ u, className = "", mini = false }: { u: Update; className?: string; mini?: boolean }) {
  return u.image ? <Photo src={postImage(u)} alt={u.title} className={className} /> : <Poster p={u.poster} className={className} mini={mini} />
}

export const initials = (name: string) =>
  name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/, "")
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

/** Chairman, Director and CEO of the foundation, from lib/team.ts and lib/updates.ts. */
export function Leaders() {
  const chair = teamMembers.find((m) => m.role === "Chairman")
  return (
    <div className="leaders">
      {chair && (
        <article className="leader">
          <div className="portrait">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={chair.image} alt={chair.name} loading="lazy" />
          </div>
          <div>
            <span className="role">Chairman, CIF@CURAJ</span>
            <h3>{chair.name}</h3>
            <p className="sub">Vice-Chancellor, Central University of Rajasthan</p>
            <p className="bio">{chair.bio}</p>
          </div>
        </article>
      )}
      <div className="leader-stack">
        {leadership.map((l) => (
          <article key={l.name} className="leader">
            <div className="portrait">
              {initials(l.name)}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {l.image && <img src={l.image} alt={l.name} loading="lazy" />}
            </div>
            <div>
              <span className="role">{l.role}</span>
              <h3>{l.name}</h3>
              <p className="sub">{l.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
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

/** "IPOSIS WORLDWIDE SECURITY SERVICES PRIVATE LIMITED" → "IPOSIS Worldwide Security Services". */
export function shortName(name: string) {
  const base = name.replace(/\s+(private limited|pvt\.? ltd\.?|llp)$/i, "").trim()
  if (base !== base.toUpperCase()) return base
  return base
    .split(" ")
    .map((w, i) => (i === 0 && w.length <= 6 ? w : w[0] + w.slice(1).toLowerCase()))
    .join(" ")
}

const hasLink = (s: Startup) => Boolean(s.link && s.link !== "#")

export function StartupCard({ s }: { s: Startup }) {
  return (
    <article className="card">
      <div className="su-top">
        <div className="su-logo">
          {s.name[0]}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt="" loading="lazy" />
        </div>
        <span className={`tag sm ${s.status === "Series A" ? "green" : "amber"}`}>{s.status}</span>
      </div>
      <h3>{shortName(s.name)}</h3>
      <div className="meta">
        <span>{s.category}</span>
        <span aria-hidden="true">&middot;</span>
        <span>Since {s.founded}</span>
      </div>
      <p>{s.description}</p>
      <span className="spacer" />
      {hasLink(s) && (
        <a className="more" href={s.link} target="_blank" rel="noopener noreferrer">
          Visit website
        </a>
      )}
    </article>
  )
}

/** Compact logo cell for the home-page portfolio grid. */
export function PortfolioCell({ s }: { s: Startup }) {
  const body = (
    <>
      <div className="pf-top">
        <div className="pf-logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.logo} alt="" loading="lazy" />
        </div>
        <span className="pf-stage">{s.status}</span>
      </div>
      <h3>{shortName(s.name)}</h3>
      <p className="pf-cat">{s.category}</p>
    </>
  )
  return hasLink(s) ? (
    <a className="pf-cell" href={s.link} target="_blank" rel="noopener noreferrer" aria-label={`${shortName(s.name)} (opens website)`}>
      {body}
    </a>
  ) : (
    <div className="pf-cell">{body}</div>
  )
}

/** Fellowship figures as a stacked list, for dark bands. */
export function FellowshipList() {
  return (
    <div className="fellow-list">
      {fellowships.map((f) => (
        <div key={f.name} className="fellow">
          <span className="tag sm">{f.audience}</span>
          <h3>{f.name}</h3>
          <div className="figs">
            {f.figures.map((x) => (
              <div key={x.label}>
                <b>{x.value}</b>
                <span>{x.label}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Both fellowships in full: figures, eligibility and benefits. */
export function Fellowships() {
  return (
    <>
      <div className="cells c2">
        {fellowships.map((f) => (
          <article key={f.name} className="card fellow-card">
            <span className="tag sm">
              {f.audience} &middot; {f.seats}
            </span>
            <h3>{f.name}</h3>
            <div className="figs">
              {f.figures.map((x) => (
                <div key={x.label}>
                  <b>{x.value}</b>
                  <span>{x.label}</span>
                </div>
              ))}
            </div>
            <p>
              <strong>Who can apply.</strong> {f.eligibility}
            </p>
            <Checks items={f.perks} />
          </article>
        ))}
      </div>
      <p className="small muted note">
        Figures as announced by CIF@CURAJ for the 2026 call. BIRAC&apos;s official guidelines on{" "}
        <a className="link" href="https://birac.nic.in/" target="_blank" rel="noopener noreferrer">
          birac.nic.in
        </a>{" "}
        are the final reference.
      </p>
    </>
  )
}

const supporters = [
  { src: "/Ministry_of_Science_and_Technology_India.svg", alt: "Department of Science & Technology, Government of India" },
  { src: "/birac.png", alt: "BIRAC, Department of Biotechnology" },
  { src: "/MEIT.png", alt: "Ministry of Electronics & Information Technology" },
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

export function Marquee({ words = ["Innovate", "Incubate", "Inspire"] }: { words?: string[] }) {
  // Two identical runs, so the -50% loop is seamless.
  const run = [...words, ...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <Fragment key={copy}>
            {run.map((w, i) => (
              <Fragment key={`${copy}-${i}`}>
                <span>{w}</span>
                <i />
              </Fragment>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  )
}

export function CtaBand({
  title = (
    <>
      Have an idea worth <em>building?</em>
    </>
  ),
  text = "Apply to CIF@CURAJ for incubation, or submit your idea for pre-incubation support, mentoring and access to labs on campus.",
  image = "/media/auditorium.webp",
}: {
  title?: React.ReactNode
  text?: string
  image?: string
}) {
  return (
    <section className="cta on-dark">
      <div className="cta-bg" data-parallax="0.12" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" loading="lazy" />
      </div>
      <div className="wrap">
        <span className="eyebrow">Start your journey</span>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="btns">
          <Link className="btn btn-gold" href="/apply">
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
