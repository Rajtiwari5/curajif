import Link from "next/link"
import { FileText, UserPlus, BarChart3, Lightbulb, ArrowRight, Clock, Phone, Mail } from "lucide-react"

const forms = [
  {
    icon: FileText,
    title: "Apply for incubation",
    description: "Join our incubation program and start your entrepreneurial journey with us.",
    status: "Open",
    timing: "Rolling admissions",
    tone: "bg-emerald-100 text-emerald-800",
    link: "/apply",
  },
  {
    icon: Lightbulb,
    title: "Submit your idea",
    description: "Share an early idea and get initial feedback from our experts.",
    status: "Open",
    timing: "Anytime",
    tone: "bg-emerald-100 text-emerald-800",
    link: "/submit-idea",
  },
  {
    icon: UserPlus,
    title: "Event registration",
    description: "Register for upcoming workshops, events and networking sessions.",
    status: "Open",
    timing: "Event-based",
    tone: "bg-sky-100 text-sky-800",
    link: "/registration",
  },
  {
    icon: BarChart3,
    title: "Stage & status update",
    description: "Current incubatees can report progress and milestone achievements.",
    status: "Incubatees",
    timing: "Monthly",
    tone: "bg-violet-100 text-violet-800",
    link: "/stage-status",
  },
]

export default function Forms() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Get involved</p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">Start your journey with us</h2>
          <p className="mt-4 text-lg text-slate-600">Pick the form that fits — it only takes a few minutes.</p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {forms.map((f) => (
            <Link
              key={f.title}
              href={f.link}
              className="group flex flex-col rounded-3xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-navy-100 hover:shadow-xl"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-50 text-navy-700 transition group-hover:bg-saffron-500 group-hover:text-white">
                  <f.icon className="h-6 w-6" />
                </span>
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${f.tone}`}>{f.status}</span>
              </div>
              <h3 className="mt-6 text-lg font-bold text-navy-800">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.description}</p>
              <div className="mt-auto flex items-center justify-between pt-6 text-sm">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="h-4 w-4" /> {f.timing}
                </span>
                <ArrowRight className="h-5 w-5 text-navy-700 transition group-hover:translate-x-1 group-hover:text-saffron-600" />
              </div>
            </Link>
          ))}
        </div>

        <div className="relative mt-16 overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 to-navy-900 px-8 py-12 text-white md:px-14">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-saffron-500/25 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h3 className="text-2xl font-extrabold md:text-3xl">Not sure where to start?</h3>
              <p className="mt-3 text-white/75">
                Our team can help with the application process, program requirements or anything about the incubation
                centre.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron-500 px-6 py-3 font-semibold transition hover:bg-saffron-600"
              >
                <Mail className="h-4 w-4" /> Contact us
              </Link>
              <a
                href="tel:+918890632934"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> +91 88906 32934
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
