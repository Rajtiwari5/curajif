import Link from "next/link"
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Youtube, ArrowUpRight } from "lucide-react"
import { INSTAGRAM_URL } from "@/lib/updates"

const socials = [
  { href: INSTAGRAM_URL, label: "Instagram", icon: Instagram },
  { href: "https://www.linkedin.com/in/curaj-incubation-foundation-39b74a34b", label: "LinkedIn", icon: Linkedin },
  { href: "https://www.facebook.com/curajofficial", label: "Facebook", icon: Facebook },
  { href: "https://x.com/curajasthan", label: "X (Twitter)", icon: Twitter },
  { href: "https://www.youtube.com/channel/UCP5Wuxa3sde1gZIMwNuhEsQ", label: "YouTube", icon: Youtube },
]

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/about", label: "About us" },
      { href: "/team", label: "Our team" },
      { href: "/facilities", label: "Facilities" },
      { href: "/programs", label: "Programs" },
      { href: "/e-yuva", label: "BIRAC E-YUVA Centre" },
      { href: "/partners", label: "Partners" },
      { href: "/news", label: "News & events" },
    ],
  },
  {
    title: "Get started",
    links: [
      { href: "/apply", label: "Apply for incubation" },
      { href: "/submit-idea", label: "Submit your idea" },
      { href: "/registration", label: "Event registration" },
      { href: "/stage-status", label: "Stage & status form" },
      { href: "/careers", label: "Careers" },
      { href: "/contact", label: "Contact us" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold md:text-3xl">Have an idea worth building?</h2>
            <p className="mt-2 text-white/65">Apply to CIF@CURAJ and get the support to take it to market.</p>
          </div>
          <Link
            href="/apply"
            className="inline-flex items-center gap-2 rounded-full bg-saffron-500 px-7 py-3.5 font-semibold transition hover:bg-saffron-600"
          >
            Apply now <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="container grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="rounded-xl bg-white p-2">
              <img src="/CIF Logo Final.png" alt="CURAJ Incubation Foundation" className="h-10 w-auto object-contain" />
            </span>
            <span className="rounded-xl bg-white p-2">
              <img src="/curaj-banner.png" alt="Central University of Rajasthan" className="h-10 w-auto object-contain" />
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Empowering young innovators, fostering entrepreneurship and building a strong innovation ecosystem — a
            DST–NIDHI supported incubator and BIRAC E-YUVA Centre at the Central University of Rajasthan.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {socials.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white/70 ring-1 ring-white/10 transition hover:bg-saffron-500 hover:text-white hover:ring-saffron-500"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-saffron-400">{col.title}</h3>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-white/65 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-saffron-400">Reach us</h3>
          <ul className="mt-5 space-y-4 text-sm text-white/65">
            <li>
              <a href="mailto:contact@curajif.in" className="flex items-center gap-3 transition hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-white/40" /> contact@curajif.in
              </a>
            </li>
            <li>
              <a href="tel:+918890632934" className="flex items-center gap-3 transition hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-white/40" /> +91 88906 32934
              </a>
            </li>
            <li>
              <a
                href="https://maps.google.com/?q=Central+University+of+Rajasthan+Bandarsindri"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 leading-relaxed transition hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                <span>
                  CURAJ Incubation Foundation, SP4 Building, NH-8, Bandarsindri, Tehsil Kishangarh, Ajmer, Rajasthan
                  305817
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} CURAJ Incubation Foundation. All rights reserved.</p>
          <a href="https://www.curaj.ac.in" target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
            Central University of Rajasthan ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
