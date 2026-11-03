import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Lightbulb, FlaskConical, Handshake, Rocket, MapPin, Award } from "lucide-react"

const pillars = [
  { icon: Lightbulb, title: "Pre-incubation", text: "Validate ideas through design thinking, mentoring and proposal support." },
  { icon: FlaskConical, title: "Prototype development", text: "Build and test in the university's labs and research facilities." },
  { icon: Handshake, title: "Mentoring network", text: "Faculty from 36 departments, industry experts and founders at every stage." },
  { icon: Rocket, title: "Incubation & funding", text: "Grants, fellowships and investor access through DST, BIRAC and partners." },
]

const facts = [
  { value: "2009", label: "Established by an Act of Parliament" },
  { value: "518", label: "Acre campus at Kishangarh" },
  { value: "A++", label: "NAAC accreditation" },
  { value: "12", label: "Schools · 36 departments" },
]

export default function About() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]" />
      <div className="container grid items-start gap-14 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">About CIF@CURAJ</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-800 md:text-[2.6rem]">
            Building Rajasthan&apos;s innovation ecosystem — from campus to market
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            The Central University of Rajasthan was established in 2009 by an Act of Parliament on a 518-acre campus
            at Kishangarh, Ajmer, on the Jaipur–Ajmer highway. Today it is a NAAC A++ accredited, UGC Category-I
            university with 12 schools and 36 academic departments, spanning life sciences, engineering, management,
            social sciences and more.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            CURAJ Incubation Foundation (CIF@CURAJ) turns that research depth into ventures. Set up under the
            guidance of the Hon&apos;ble Vice Chancellor, it identifies, encourages and fosters entrepreneurial talent
            on campus and across the region. As a DST–NIDHI supported incubator and a BIRAC E-YUVA Centre, we help
            innovators move from research idea to working prototype to fundable venture.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-2xl border bg-white p-5 transition hover:border-navy-100 hover:shadow-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 text-navy-700">
                  <p.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-navy-800">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>

          <Link href="/about" className="mt-8 inline-flex items-center gap-1.5 font-semibold text-navy-700 hover:text-saffron-600">
            Read our story <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Campus photo collage */}
        <div className="relative lg:sticky lg:top-28 lg:mt-10">
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-saffron-100 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-navy-100 blur-2xl" />

          <div className="relative grid grid-cols-6 grid-rows-[repeat(6,minmax(0,1fr))] gap-3 sm:gap-4" style={{ aspectRatio: "1 / 1.02" }}>
            <figure className="relative col-span-6 row-span-3 overflow-hidden rounded-3xl shadow-xl">
              <Image src="/admin-building.jpg" alt="Administrative building, Central University of Rajasthan" fill sizes="(max-width:1024px) 100vw, 560px" className="object-cover" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-sm font-semibold text-white">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-saffron-400" /> CURAJ campus, Kishangarh
                </span>
              </figcaption>
            </figure>
            <figure className="relative col-span-3 row-span-3 overflow-hidden rounded-3xl shadow-lg">
              <Image src="/image copy 5.png" alt="School of Life Sciences building, CURAJ" fill sizes="(max-width:1024px) 50vw, 280px" className="object-cover" />
            </figure>
            <figure className="relative col-span-3 row-span-3 overflow-hidden rounded-3xl shadow-lg">
              <Image src="/img2.jpg" alt="Founders and faculty at the National Symposium on Startup & Entrepreneurship, CURAJ" fill sizes="(max-width:1024px) 50vw, 280px" className="object-cover" />
            </figure>
          </div>

          {/* Fact card */}
          <div className="relative -mt-10 mx-4 rounded-2xl bg-navy-800 p-5 text-white shadow-2xl sm:mx-8">
            <div className="flex items-center gap-3">
              <img src="/CURAJ Logo.png" alt="" className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
              <p className="text-sm font-bold">Central University of Rajasthan</p>
              <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-saffron-500 px-2.5 py-1 text-[11px] font-bold">
                <Award className="h-3.5 w-3.5" /> NAAC A++
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col">
                  <dd className="text-xl font-extrabold text-saffron-400">{f.value}</dd>
                  <dt className="text-[11px] leading-snug text-white/65">{f.label}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
