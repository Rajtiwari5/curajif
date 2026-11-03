import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  FlaskConical,
  Instagram,
  Microscope,
  Wrench,
  Building,
  Trophy,
  Presentation,
  Users2,
  Megaphone,
  Sparkles,
  Newspaper,
  Mail,
} from "lucide-react"
import SmartLink from "@/components/smart-link"
import {
  updates,
  formatDate,
  isOpen,
  leadership,
  ecosystemPartners,
  milestones,
  fellowships,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  igLink,
  postImage,
  type UpdateCategory,
} from "@/lib/updates"


function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">{children}</p>
}

/* ------------------------------------------------------------------ */
/* Hiring banner — shows only while an opening is live                 */
/* ------------------------------------------------------------------ */
export function HiringBanner() {
  const job = updates.find((u) => u.category === "Opportunity" && isOpen(u) && /hiring/i.test(u.title))
  if (!job) return null
  return (
    <section className="py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 to-navy-900 p-8 text-white md:p-12">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-saffron-500/25 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> Now hiring
              </span>
              <h2 className="mt-4 text-2xl font-extrabold md:text-3xl">Join the team at our BIRAC E-YUVA Centre</h2>
              <p className="mt-3 max-w-xl text-white/75">{job.summary}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-saffron-400">
                <CalendarClock className="h-4 w-4" /> Last date to apply: {formatDate(job.deadline!)}
              </p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <ul className="space-y-3">
                {job.highlights?.map((h) => {
                  const [role, pay] = h.split(" — ")
                  return (
                    <li key={h} className="flex items-center justify-between gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0">
                      <span className="inline-flex items-center gap-2 font-semibold">
                        <Briefcase className="h-4 w-4 text-saffron-400" /> {role}
                      </span>
                      <span className="text-sm text-white/70">{pay}</span>
                    </li>
                  )
                })}
              </ul>
              {job.cta && (
                <SmartLink
                  href={job.cta.href}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-saffron-500 px-6 py-3 font-semibold transition hover:bg-saffron-600"
                >
                  {job.cta.label} <ArrowRight className="h-4 w-4" />
                </SmartLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Compact update cards filtered by category                           */
/* ------------------------------------------------------------------ */
const catIcon: Record<UpdateCategory, typeof Trophy> = {
  Opportunity: Sparkles,
  Achievement: Trophy,
  Event: Presentation,
  Outreach: Users2,
  Announcement: Megaphone,
  "In the news": Newspaper,
}

export function UpdatesStrip({
  eyebrow,
  title,
  description,
  categories,
  limit = 3,
  tone = "white",
}: {
  eyebrow: string
  title: string
  description?: string
  categories: UpdateCategory[]
  limit?: number
  tone?: "white" | "slate"
}) {
  const items = updates.filter((u) => categories.includes(u.category)).slice(0, limit)
  if (!items.length) return null
  return (
    <section className={`py-20 ${tone === "slate" ? "bg-slate-50" : "bg-white"}`}>
      <div className="container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">{title}</h2>
            {description && <p className="mt-3 text-lg text-slate-600">{description}</p>}
          </div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-saffron-600">
            <Instagram className="h-4 w-4" /> {INSTAGRAM_HANDLE}
          </a>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((u) => {
            const Icon = catIcon[u.category]
            return (
              <a
                key={u.id}
                href={igLink(u)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-3xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {u.image && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <Image src={postImage(u)} alt="" fill aria-hidden sizes="320px" className="scale-110 object-cover opacity-60 blur-xl" />
                    <Image src={postImage(u)} alt={u.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain transition duration-500 group-hover:scale-[1.03]" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 font-bold text-navy-700">
                    <Icon className="h-3.5 w-3.5" /> {u.category}
                  </span>
                  <span className="text-muted-foreground">{formatDate(u.date)}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-navy-800">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{u.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-navy-700 group-hover:text-saffron-600">
                  View post <ArrowUpRight className="h-4 w-4" />
                </span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* About: credentials + journey timeline                               */
/* ------------------------------------------------------------------ */
export function Credentials() {
  const items = [
    { icon: Building, title: "DST–NIDHI supported", text: "Part of the Department of Science & Technology's NIDHI incubation ecosystem." },
    { icon: Microscope, title: "BIRAC E-YUVA Centre", text: "Selected in 2026 as a newly established BIRAC E-YUVA Centre for young life-science innovators." },
    { icon: Users2, title: "VIBRANT programme", text: "Regional outreach through Design Thinking Workshops and sensitisation sessions." },
  ]
  return (
    <section className="border-b bg-white py-14">
      <div className="container grid gap-6 md:grid-cols-3">
        {items.map((i) => (
          <div key={i.title} className="flex gap-4 rounded-2xl border p-6">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-saffron-50 text-saffron-600">
              <i.icon className="h-6 w-6" />
            </span>
            <div>
              <h3 className="font-bold text-navy-800">{i.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{i.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function Milestones() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>Our journey</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">From campus sessions to a national-scheme incubator</h2>
          <p className="mt-4 text-lg text-slate-600">
            Key milestones, including the latest from our Instagram.
          </p>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-semibold text-navy-700 hover:text-saffron-600">
            <Instagram className="h-4 w-4" /> Follow the journey
          </a>
        </div>
        <ol className="relative border-l-2 border-navy-100 pl-8">
          {milestones.map((m, i) => (
            <li key={m.year} className="relative pb-9 last:pb-0">
              <span
                className={`absolute -left-[41px] top-0.5 h-5 w-5 rounded-full border-4 border-slate-50 ${
                  i >= milestones.length - 3 ? "bg-saffron-500" : "bg-navy-700"
                }`}
              />
              <p className="text-sm font-bold text-saffron-600">{m.year}</p>
              <p className="mt-1 text-base leading-relaxed text-slate-700">{m.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Team: leadership                                                    */
/* ------------------------------------------------------------------ */
export function Leadership() {
  return (
    <section className="bg-white pt-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Leading CIF@CURAJ</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">Incubation leadership</h2>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-6 sm:grid-cols-2">
          {leadership.map((p) => (
            <div key={p.name} className="flex items-center gap-5 rounded-3xl border bg-gradient-to-br from-navy-50 to-white p-6">
              {p.image ? (
                <Image src={p.image} alt={p.name} width={80} height={80} className="h-20 w-20 shrink-0 rounded-2xl object-cover" />
              ) : (
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-navy-700 text-2xl font-extrabold text-white">
                  {p.name.replace(/^(Mr|Dr|Prof)\.\s*/, "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
              )}
              <div>
                <h3 className="text-lg font-bold text-navy-800">{p.name}</h3>
                <p className="text-sm font-semibold text-saffron-600">{p.role}</p>
                <p className="mt-1 text-sm text-slate-600">{p.detail}</p>
                {p.email && (
                  <a href={`mailto:${p.email}`} className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700 hover:text-saffron-600">
                    <Mail className="h-3.5 w-3.5" /> {p.email}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Programs: fellowships                                               */
/* ------------------------------------------------------------------ */
export function Fellowships() {
  const call = updates.find((u) => u.id === "DeJci3mk5zu")
  const open = call ? isOpen(call) : false
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Fellowships · with BIRAC &amp; DBT</Eyebrow>
            <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">E-YUVA &amp; Innovation Fellowships</h2>
            <p className="mt-3 text-lg text-slate-600">
              Paid research fellowships at CURAJ&apos;s E-YUVA Centre for students and researchers turning ideas into
              translational research.
            </p>
          </div>
          {call && (
            <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${open ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-700"}`}>
              <CalendarClock className="h-4 w-4" />
              {open ? `Apply by ${formatDate(call.deadline!)}` : `2026 call closed ${formatDate(call.deadline!)}`}
            </span>
          )}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {fellowships.map((f, i) => (
            <div key={f.name} className={`rounded-3xl p-8 ${i === 1 ? "bg-navy-800 text-white" : "border bg-white"}`}>
              <p className={`text-sm font-semibold ${i === 1 ? "text-saffron-400" : "text-saffron-600"}`}>{f.audience} · {f.seats}</p>
              <h3 className={`mt-2 text-2xl font-extrabold ${i === 1 ? "text-white" : "text-navy-800"}`}>{f.name}</h3>
              <p className={`mt-3 text-sm ${i === 1 ? "text-white/70" : "text-slate-600"}`}>{f.eligibility}</p>
              <ul className="mt-6 space-y-3">
                {f.perks.map((p) => (
                  <li key={p} className={`flex items-start gap-3 ${i === 1 ? "text-white/85" : "text-slate-700"}`}>
                    <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${i === 1 ? "text-saffron-400" : "text-saffron-500"}`} /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/e-yuva" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-saffron-600">
          Everything about the E-YUVA Centre <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-3 text-sm text-slate-500">
          Details as announced on {INSTAGRAM_HANDLE}. Official guidelines and applications:{" "}
          <a href="https://www.birac.nic.in/" target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-700 underline underline-offset-2">
            birac.nic.in
          </a>
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Facilities: E-YUVA centre                                           */
/* ------------------------------------------------------------------ */
export function EYuvaCentre() {
  const labs = [
    { icon: FlaskConical, title: "Biotechnology Lab", text: "Life-science research space for E-YUVA and Innovation fellows." },
    { icon: Wrench, title: "Fabrication & prototyping", text: "Prototype development facilities to turn ideas into working models." },
    { icon: Building, title: "Incubation spaces", text: "Desks and meeting rooms for budding startups on campus." },
  ]
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
            <Image src="/img14.jpg" alt="Startup expo at CURAJ" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-6 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5">
            <Image src="/birac.png" alt="BIRAC" width={120} height={48} className="h-10 w-auto object-contain" />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <Eyebrow>New · BIRAC-supported</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">The E-YUVA Centre at CURAJ</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            In 2026 CURAJ was selected as a newly established BIRAC E-YUVA Centre. It promotes research, innovation
            and startup development in life sciences and biotechnology — hosting fellows, mentoring sessions and
            proposal-writing workshops.
          </p>
          <div className="mt-8 space-y-4">
            {labs.map((l) => (
              <div key={l.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                  <l.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold text-navy-800">{l.title}</h3>
                  <p className="text-sm text-slate-600">{l.text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/e-yuva" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-saffron-600">
            Explore the E-YUVA Centre <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Partners: ecosystem bodies from posts                               */
/* ------------------------------------------------------------------ */
export function EcosystemPartners() {
  return (
    <section className="bg-white py-20">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Working together now</Eyebrow>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">Our active ecosystem partners</h2>
          <p className="mt-3 text-lg text-slate-600">The bodies behind our current fellowships, centre and outreach.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ecosystemPartners.map((p) => (
            <div key={p.name} className="flex flex-col rounded-3xl border p-6 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative flex h-16 items-center">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} fill sizes="200px" className="object-contain object-left" />
                ) : (
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-saffron-50 text-saffron-600">
                    <Users2 className="h-7 w-7" />
                  </span>
                )}
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-800">{p.name}</h3>
              <p className="text-xs font-medium text-muted-foreground">{p.full}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{p.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Contact: careers + Instagram                                        */
/* ------------------------------------------------------------------ */
export function ContactExtras() {
  const job = updates.find((u) => isOpen(u) && /hiring/i.test(u.title))
  return (
    <section className="bg-slate-50 py-16">
      <div className="container grid gap-6 md:grid-cols-2">
        {job && (
          <Link href="/careers" className="group flex gap-5 rounded-3xl bg-navy-800 p-7 text-white transition hover:-translate-y-1 hover:shadow-xl">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-saffron-400">
              <Briefcase className="h-6 w-6" />
            </span>
            <span>
              <span className="text-xs font-bold uppercase tracking-wider text-saffron-400">Careers</span>
              <span className="mt-1 block text-lg font-bold">E-YUVA Centre openings — apply by {formatDate(job.deadline!)}</span>
              <span className="mt-1 block text-sm text-white/70">Project Coordinator, Project Assistant and Office Assistant roles.</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-saffron-400">
                See roles &amp; eligibility <ArrowRight className="h-4 w-4" />
              </span>
            </span>
          </Link>
        )}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="group flex gap-5 rounded-3xl border bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 text-white">
            <Instagram className="h-6 w-6" />
          </span>
          <span>
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-600">Stay updated</span>
            <span className="mt-1 block text-lg font-bold text-navy-800">Follow {INSTAGRAM_HANDLE}</span>
            <span className="mt-1 block text-sm text-slate-600">Workshops, fellowships, hackathon wins and calls — first on Instagram.</span>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-saffron-600">
              Open Instagram <ArrowUpRight className="h-4 w-4" />
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Home: E-YUVA spotlight                                              */
/* ------------------------------------------------------------------ */
export function EYuvaSpotlight() {
  const stats = [
    { v: "3", l: "Innovation Fellow seats" },
    { v: "5", l: "E-YUVA team slots" },
    { v: "₹50k", l: "per month for post-docs" },
    { v: "₹2.5 L", l: "annual grant per UG team" },
  ]
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-saffron-500 via-saffron-500 to-amber-500 p-8 text-white md:p-12">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-navy-800/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-800 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                <Megaphone className="h-3.5 w-3.5" /> Important announcement
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight md:text-[2.6rem]">
                CURAJ is now a BIRAC E-YUVA Centre
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/90">
                A new milestone for the university: funded fellowships, research grants and mentoring for young
                life-science innovators — right here on campus.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/e-yuva" className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-800 px-6 py-3 font-semibold transition hover:bg-navy-900">
                  Explore the centre <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/careers" className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3 font-semibold ring-1 ring-white/40 transition hover:bg-white/25">
                  <Briefcase className="h-4 w-4" /> Join the team
                </Link>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.l} className="flex flex-col rounded-2xl bg-white/15 p-5 ring-1 ring-white/25 backdrop-blur">
                  <dd className="text-3xl font-extrabold">{s.v}</dd>
                  <dt className="mt-1 text-sm text-white/85">{s.l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
