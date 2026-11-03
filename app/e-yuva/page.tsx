import Image from "next/image"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import PostCard from "@/components/post-card"
import { HiringBanner } from "@/components/insta-sections"
import { ArrowRight, ArrowUpRight, CheckCircle2, FlaskConical, Mail, Users, Lightbulb, Microscope, Megaphone } from "lucide-react"
import { eyuva, fellowships, updates, formatDate, isOpen } from "@/lib/updates"

export const metadata = {
  title: "BIRAC E-YUVA Centre",
  description:
    "CURAJ is a newly established BIRAC E-YUVA Centre — fellowships, research grants and mentoring for young life-science innovators at the Central University of Rajasthan.",
}

export default function EYuvaPage() {
  const callOpen = isOpen({ deadline: eyuva.call2026.closes })
  const announcement = updates.find((u) => u.id === "Dd6E8V5E-RF")!
  const related = updates.filter((u) => ["De6VWUPTQhj", "DejcT8nTt_4", "Delkv8hE7ji"].includes(u.id))
  const today = new Date()

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="New · BIRAC E-YUVA Centre"
          title="Take your research"
          highlight="beyond ideas"
          description="CURAJ has been selected as a newly established BIRAC E-YUVA Centre — empowering young researchers to take on value-added, innovative translational research."
          image="/img15.jpeg"
          imageAlt="Students at a CURAJ innovation session"
          badges={["Supported by BIRAC & DBT", "Life sciences & biotechnology", callOpen ? `2026 call closes ${formatDate(eyuva.call2026.closes)}` : "2026 call closed"]}
          crumbs={[{ href: "/programs", label: "Programs" }, { href: "/e-yuva", label: "E-YUVA Centre" }]}
        />

        {/* Announcement */}
        <section className="bg-white py-16 md:py-20">
          <div className="container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="mx-auto w-full max-w-sm">
              <PostCard post={announcement} />
            </div>
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-saffron-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-saffron-600">
                <Megaphone className="h-3.5 w-3.5" /> A new milestone for CURAJ
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-navy-800 md:text-4xl">What the E-YUVA Centre means</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                BIRAC&apos;s E-YUVA scheme is about empowering youth to undertake value-added, innovative translational
                research. As an E-YUVA Centre, CURAJ hosts funded fellows, awards research grants and mentors teams
                toward products and ventures.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Lightbulb, t: "Ideas to research", d: "Funded projects for students and young researchers" },
                  { icon: FlaskConical, t: "Lab access", d: "Biotech and prototyping facilities on campus" },
                  { icon: Users, t: "Mentoring", d: "Faculty mentors and incubation support" },
                ].map((x) => (
                  <div key={x.t} className="rounded-2xl border p-4">
                    <x.icon className="h-5 w-5 text-saffron-500" />
                    <p className="mt-3 font-bold text-navy-800">{x.t}</p>
                    <p className="mt-1 text-sm text-slate-600">{x.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Fellowships with eligibility */}
        <section id="fellowships" className="scroll-mt-24 bg-slate-50 py-16 md:py-20">
          <div className="container">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Fellowships</p>
                <h2 className="mt-2 text-3xl font-extrabold text-navy-800 md:text-4xl">Two ways to join</h2>
              </div>
              <a
                href={eyuva.call2026.applyAt}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy-700 px-6 py-3 font-semibold text-navy-700 transition hover:bg-navy-700 hover:text-white"
              >
                Apply via BIRAC <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {fellowships.map((f, i) => (
                <div key={f.name} className={`flex flex-col rounded-3xl p-8 ${i === 1 ? "bg-navy-800 text-white" : "border bg-white"}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`text-sm font-semibold ${i === 1 ? "text-saffron-400" : "text-saffron-600"}`}>{f.audience}</p>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${i === 1 ? "bg-white/10" : "bg-navy-50 text-navy-700"}`}>{f.seats}</span>
                  </div>
                  <h3 className={`mt-2 text-2xl font-extrabold ${i === 1 ? "text-white" : "text-navy-800"}`}>{f.name}</h3>
                  <div className={`mt-5 rounded-2xl p-4 text-sm ${i === 1 ? "bg-white/5 text-white/80" : "bg-slate-50 text-slate-700"}`}>
                    <span className="font-semibold">Who can apply: </span>
                    {f.eligibility}
                  </div>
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
            <p className="mt-6 text-sm text-slate-500">
              Figures as announced by CIF@CURAJ for the 2026 call. BIRAC&apos;s official guidelines on birac.nic.in are the
              final reference.
            </p>
          </div>
        </section>

        {/* Timeline + contact */}
        <section className="py-16 md:py-20">
          <div className="container grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">2026 at a glance</p>
              <h2 className="mt-2 text-3xl font-extrabold text-navy-800">E-YUVA timeline</h2>
              <ol className="relative mt-8 border-l-2 border-navy-100 pl-8">
                {eyuva.timeline.map((e) => {
                  const past = new Date(e.date + "T23:59:59+05:30") < today
                  return (
                    <li key={e.date + e.label} className="relative pb-7 last:pb-0">
                      <span className={`absolute -left-[41px] top-0.5 h-5 w-5 rounded-full border-4 border-white ${past ? "bg-navy-700" : "bg-saffron-500 ring-4 ring-saffron-100"}`} />
                      <p className={`text-sm font-bold ${past ? "text-navy-700" : "text-saffron-600"}`}>
                        {formatDate(e.date)} {!past && <span className="ml-1 rounded-full bg-saffron-50 px-2 py-0.5 text-[11px]">Upcoming</span>}
                      </p>
                      <p className="mt-0.5 text-slate-700">{e.label}</p>
                    </li>
                  )
                })}
              </ol>
            </div>
            <aside className="h-fit rounded-3xl border bg-gradient-to-br from-navy-50 to-white p-8">
              <Microscope className="h-8 w-8 text-saffron-500" />
              <h3 className="mt-4 text-xl font-extrabold text-navy-800">Questions about E-YUVA?</h3>
              <div className="mt-5 flex items-center gap-4">
                <Image src="/img21.jpg" alt={eyuva.contact.name} width={64} height={64} className="h-16 w-16 rounded-2xl object-cover" />
                <div>
                  <p className="font-bold text-navy-800">{eyuva.contact.name}</p>
                  <p className="text-sm text-slate-600">{eyuva.contact.title}</p>
                </div>
              </div>
              <a
                href={`mailto:${eyuva.contact.email}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-700 px-5 py-3 font-semibold text-white transition hover:bg-navy-800"
              >
                <Mail className="h-4 w-4" /> {eyuva.contact.email}
              </a>
              <Link href="/careers" className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-saffron-600">
                Work at the centre <ArrowRight className="h-4 w-4" />
              </Link>
            </aside>
          </div>
        </section>

        {/* Related posts */}
        <section className="bg-slate-50 py-16 md:py-20">
          <div className="container">
            <h2 className="text-2xl font-extrabold text-navy-800 md:text-3xl">E-YUVA on Instagram</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} post={p} compact />
              ))}
            </div>
          </div>
        </section>

        <HiringBanner />
      </main>
      <Footer />
    </div>
  )
}
