import Link from "next/link"
import { Words } from "@/components/site-ui"

interface PageHeroProps {
  eyebrow: string
  title: string
  highlight?: string
  description: string
  image?: string
  imageAlt?: string
  /** CSS object-position for the photo, e.g. "center 30%". */
  imagePosition?: string
  /** Width / height of the photo frame (default 3 / 2). */
  imageRatio?: string
  badges?: string[]
  crumbs?: { href: string; label: string }[]
  /** Leaves room below for a panel that overlaps the band (the application forms). */
  compact?: boolean
  children?: React.ReactNode
}

/**
 * Inner-page header: navy band with breadcrumb and a large serif title. With a photo, the
 * picture sits beside the title and hangs over the edge of the band into the page.
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt = "",
  imagePosition,
  imageRatio,
  badges = [],
  crumbs = [],
  compact = false,
  children,
}: PageHeroProps) {
  const count = title.split(" ").length
  const extras = (
    <>
      {badges.length > 0 && (
        <div className="tags">
          {badges.map((b) => (
            <span key={b} className="tag">
              {b}
            </span>
          ))}
        </div>
      )}
      {children && <div className="btns">{children}</div>}
    </>
  )

  return (
    <section className={`phero on-dark${image ? " has-img" : ""}${compact ? " compact" : ""}`}>
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="rise" style={{ "--i": 0 } as React.CSSProperties}>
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
        <div className="phero-grid">
          <div className="phero-copy">
            <span className="eyebrow rise" style={{ "--i": 0 } as React.CSSProperties}>
              {eyebrow}
            </span>
            <h1>
              <Words text={title} />
              {highlight && (
                <>
                  {" "}
                  <em>
                    <Words text={highlight} start={count} />
                  </em>
                </>
              )}
            </h1>
            {image && (
              <div className="rise" style={{ "--i": 2 } as React.CSSProperties}>
                <p className="lead">{description}</p>
                {extras}
              </div>
            )}
          </div>
          {image ? (
            <div className="phero-art">
              <figure className="media" style={imageRatio ? { aspectRatio: imageRatio } : undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt={imageAlt} fetchPriority="high" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
              </figure>
            </div>
          ) : (
            <div className="phero-side rise" style={{ "--i": 2 } as React.CSSProperties}>
              <p className="lead">{description}</p>
              {extras}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
