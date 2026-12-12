import Link from "next/link"

interface PageHeroProps {
  eyebrow: string
  title: string
  highlight?: string
  description: string
  image?: string
  imageAlt?: string
  badges?: string[]
  crumbs?: { href: string; label: string }[]
  children?: React.ReactNode
}

/** Shared inner-page hero: navy band with breadcrumb, headline and an optional background photo. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  badges = [],
  crumbs = [],
  children,
}: PageHeroProps) {
  return (
    <section className="phero">
      {image && (
        <div className="hero-bg" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" />
        </div>
      )}
      <div className="wrap">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link href="/">Home</Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.href} aria-current={i === crumbs.length - 1 ? "page" : undefined}>
                {i === crumbs.length - 1 ? c.label : <Link href={c.href}>{c.label}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {title}
          {highlight ? ` ${highlight}` : ""}
        </h1>
        <p>{description}</p>
        {badges.length > 0 && (
          <div className="tags">
            {badges.map((b) => (
              <span key={b} className="tag">
                {b}
              </span>
            ))}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
