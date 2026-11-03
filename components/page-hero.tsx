import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface PageHeroProps {
  eyebrow: string
  title: string
  highlight?: string
  description: string
  image: string
  imageAlt?: string
  badges?: string[]
  crumbs?: { href: string; label: string }[]
  children?: React.ReactNode
}

/** Shared inner-page hero: navy band, breadcrumb, headline and a photo panel. */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image,
  imageAlt = "",
  badges = [],
  crumbs = [],
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(242,140,24,0.2),transparent_45%),linear-gradient(120deg,#0A1430,#16295C)]" />
      <div className="container grid items-center gap-10 py-14 md:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <div>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs font-medium text-white/55">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.href} className="inline-flex items-center gap-1">
                <ChevronRight className="h-3 w-3" />
                <Link href={c.href} className="hover:text-white">
                  {c.label}
                </Link>
              </span>
            ))}
          </nav>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-saffron-400">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-extrabold leading-[1.1] sm:text-5xl">
            {title}{" "}
            {highlight && (
              <span className="bg-gradient-to-r from-saffron-400 to-amber-200 bg-clip-text text-transparent">{highlight}</span>
            )}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{description}</p>
          {badges.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {badges.map((b) => (
                <span key={b} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold">
                  {b}
                </span>
              ))}
            </div>
          )}
          {children}
        </div>
        <div className="relative hidden lg:block">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-saffron-500/25 via-transparent to-sky-400/20 blur-2xl" />
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
            <Image src={image} alt={imageAlt} fill priority sizes="45vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
