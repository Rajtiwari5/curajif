import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import PageHero from "@/components/page-hero"
import { ArrowUpRight, Briefcase, CalendarClock, CheckCircle2, GraduationCap, Instagram, IndianRupee, Info, UserRound } from "lucide-react"
import { recruitment, formatDate, isOpen, igLink } from "@/lib/updates"

export const metadata = {
  title: "Careers",
  description: "Openings at the BIRAC-supported E-YUVA Centre, CURAJ Incubation Foundation, Central University of Rajasthan.",
}

export default function CareersPage() {
  const open = isOpen({ deadline: recruitment.closes })
  const dates = [
    { label: "Applications opened", value: formatDate(recruitment.opens) },
    { label: "Last date to apply", value: `${formatDate(recruitment.closes)}, ${recruitment.closesTime}` },
    { label: "Interview", value: recruitment.interview },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="Careers"
          title="Help build the"
          highlight="BIRAC E-YUVA Centre"
          description="We're recruiting the founding team of CURAJ's new E-YUVA Centre — supporting research, innovation and startups in life sciences and biotechnology."
          image="/img14.jpg"
          imageAlt="Startup expo at the Central University of Rajasthan"
          badges={[open ? `Applications open · apply by ${formatDate(recruitment.closes)}` : "Applications closed", "3 positions"]}
          crumbs={[{ href: "/about", label: "About" }, { href: "/careers", label: "Careers" }]}
        />

        {/* Key dates */}
        <section className="border-b bg-white">
          <div className="container grid gap-px overflow-hidden py-0 sm:grid-cols-3">
            {dates.map((d) => (
              <div key={d.label} className="flex items-center gap-4 py-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-saffron-50 text-saffron-600">
                  <CalendarClock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{d.label}</p>
                  <p className="font-bold text-navy-800">{d.value}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Roles */}
        <section className="bg-slate-50 py-16 md:py-20">
          <div className="container">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Open positions</p>
                <h2 className="mt-2 text-3xl font-extrabold text-navy-800 md:text-4xl">{recruitment.title}</h2>
              </div>
              <a
                href={recruitment.notice}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy-700 px-6 py-3 font-semibold text-white transition hover:bg-navy-800"
              >
                Official notice &amp; apply <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {recruitment.jobs.map((j, i) => (
                <article key={j.role} className={`flex flex-col rounded-3xl p-7 ${i === 0 ? "bg-navy-800 text-white" : "border bg-white"}`}>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${i === 0 ? "bg-white/10 text-saffron-400" : "bg-navy-50 text-navy-700"}`}>
                      <Briefcase className="h-6 w-6" />
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${open ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`}>
                      {open ? "Hiring" : "Closed"}
                    </span>
                  </div>
                  <h3 className={`mt-5 text-2xl font-extrabold ${i === 0 ? "text-white" : "text-navy-800"}`}>{j.role}</h3>
                  <p className={`mt-1 text-sm ${i === 0 ? "text-white/70" : "text-slate-600"}`}>{j.role_summary}</p>

                  <dl className={`mt-6 space-y-4 border-t pt-6 text-sm ${i === 0 ? "border-white/10" : ""}`}>
                    <div className="flex gap-3">
                      <IndianRupee className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-saffron-400" : "text-saffron-500"}`} />
                      <div>
                        <dt className="sr-only">Pay</dt>
                        <dd className="font-bold">{j.pay}</dd>
                        <dd className={i === 0 ? "text-white/60" : "text-muted-foreground"}>{j.payNote}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <GraduationCap className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-saffron-400" : "text-saffron-500"}`} />
                      <div>
                        <dt className="font-semibold">Essential qualification</dt>
                        <dd className={i === 0 ? "text-white/75" : "text-slate-600"}>{j.qualification}</dd>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <UserRound className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-saffron-400" : "text-saffron-500"}`} />
                      <div>
                        <dt className="font-semibold">Age limit</dt>
                        <dd className={i === 0 ? "text-white/75" : "text-slate-600"}>{j.age} on the last date of application</dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-6">
                    <p className="text-sm font-semibold">Desirable</p>
                    <ul className="mt-2 space-y-2">
                      {j.desirable.map((d) => (
                        <li key={d} className={`flex gap-2 text-sm ${i === 0 ? "text-white/75" : "text-slate-600"}`}>
                          <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${i === 0 ? "text-saffron-400" : "text-saffron-500"}`} /> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Terms */}
        <section className="py-16">
          <div className="container grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div className="rounded-3xl border p-8">
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-navy-800">
                <Info className="h-5 w-5 text-saffron-500" /> Before you apply
              </h2>
              <ul className="mt-5 space-y-3">
                {recruitment.terms.map((t) => (
                  <li key={t} className="flex gap-3 text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-saffron-500" /> {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-slate-500">
                This page summarises the advertisement. The official notice on curaj.ac.in is the final reference for
                eligibility, relaxations and selection.
              </p>
            </div>
            <a
              href={igLink({ kind: "p", id: recruitment.postId })}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500 to-teal-700 p-8 text-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">Recruitment 2026</span>
                <span className="relative -mr-2 -mt-2 h-40 w-32 shrink-0 rotate-3 overflow-hidden rounded-xl shadow-2xl ring-4 ring-white/30 transition group-hover:rotate-0">
                  <Image src="/instagram/DfHG5u7Rzdq.webp" alt="We are hiring poster" fill sizes="128px" className="object-cover object-top" />
                </span>
              </div>
              <div className="mt-6">
                <p className="text-3xl font-extrabold leading-tight">See the full advertisement on Instagram</p>
                <p className="mt-2 text-white/80">All four pages: posts, qualifications, job descriptions and general terms.</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                  <Instagram className="h-5 w-5" /> Open post <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
