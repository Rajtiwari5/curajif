import Link from "next/link"
import { Users, IndianRupee, BookOpen, Rocket, Briefcase, Network, ArrowRight, Check } from "lucide-react"

const programs = [
  {
    slug: "accelerator",
    icon: Rocket,
    title: "Accelerator Program",
    description: "An intensive 3-month track to fast-track early-stage startups with mentorship, funding and resources.",
    features: ["Weekly mentor sessions", "Seed funding support", "Demo day presentation"],
    featured: true,
  },
  {
    slug: "mentorship",
    icon: Users,
    title: "Mentorship Network",
    description: "Connect with industry experts, faculty and successful founders for focused, practical guidance.",
    features: ["1-on-1 mentoring", "Domain expertise", "Network access"],
  },
  {
    slug: "funding",
    icon: IndianRupee,
    title: "Funding Support",
    description: "Navigate grants, fellowships, angel investors and venture capital — including DST and BIRAC schemes.",
    features: ["Grant applications", "Investor introductions", "Pitch preparation"],
  },
  {
    slug: "workshops",
    icon: BookOpen,
    title: "Workshops & Training",
    description: "Design thinking, proposal writing and business skills sessions led by practitioners.",
    features: ["Design Thinking Workshops", "Proposal writing", "Legal & compliance"],
  },
  {
    slug: "co-working",
    icon: Briefcase,
    title: "Co-working Space",
    description: "A modern workspace on campus with everything your team needs to collaborate and grow.",
    features: ["Dedicated desks", "Meeting rooms", "High-speed internet"],
  },
  {
    slug: "alumni",
    icon: Network,
    title: "Alumni Network",
    description: "Join a thriving community of founders and keep learning from your peers.",
    features: ["Networking events", "Peer support", "Partnership opportunities"],
  },
]

export default function Programs() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Programs &amp; services</p>
          <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">Support at every stage of your journey</h2>
          <p className="mt-4 text-lg text-slate-600">
            From a first idea to a funded company — choose the track that fits where you are today.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <Link
              key={p.slug}
              href={`/programs/${p.slug}`}
              className={`group relative flex flex-col rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                p.featured ? "border-transparent bg-navy-800 text-white" : "bg-white hover:border-navy-100"
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-saffron-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                  Flagship
                </span>
              )}
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                  p.featured
                    ? "bg-white/10 text-saffron-400"
                    : "bg-navy-50 text-navy-700 group-hover:bg-navy-700 group-hover:text-white"
                }`}
              >
                <p.icon className="h-6 w-6" />
              </span>
              <h3 className={`mt-6 text-xl font-bold ${p.featured ? "text-white" : "text-navy-800"}`}>{p.title}</h3>
              <p className={`mt-2 leading-relaxed ${p.featured ? "text-white/70" : "text-slate-600"}`}>{p.description}</p>
              <ul className="mt-5 space-y-2">
                {p.features.map((f) => (
                  <li key={f} className={`flex items-center gap-2 text-sm ${p.featured ? "text-white/85" : "text-slate-700"}`}>
                    <Check className={`h-4 w-4 ${p.featured ? "text-saffron-400" : "text-saffron-500"}`} />
                    {f}
                  </li>
                ))}
              </ul>
              <span
                className={`mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold ${
                  p.featured ? "text-saffron-400" : "text-navy-700 group-hover:text-saffron-600"
                }`}
              >
                Explore program <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
