import Link from "next/link"
import { ArrowRight, Lightbulb, FlaskConical, Handshake, Rocket } from "lucide-react"

const pillars = [
  { icon: Lightbulb, title: "Pre-incubation", text: "Validate ideas through design thinking, mentoring and proposal support." },
  { icon: FlaskConical, title: "Prototype development", text: "Access university labs and research facilities to build and test." },
  { icon: Handshake, title: "Mentoring network", text: "Faculty, industry experts and founders guiding every stage." },
  { icon: Rocket, title: "Incubation & funding", text: "Grants, fellowships and investor access through DST, BIRAC and partners." },
]

export default function About() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_60%)]" />
      <div className="container grid items-center gap-14 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">About CIF@CURAJ</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-navy-800 md:text-[2.6rem]">
            Building Rajasthan&apos;s innovation ecosystem — from campus to market
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            CURAJ Incubation Foundation of the Central University of Rajasthan was set up under the guidance of the
            Hon&apos;ble Vice Chancellor to identify, encourage and foster entrepreneurial talent within CURAJ and the
            surrounding region.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            As a DST–NIDHI supported incubator and a BIRAC E-YUVA Centre, we help innovators move from research idea to
            working prototype to fundable venture.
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

        <div className="relative">
          <div className="absolute -right-6 -top-6 h-40 w-40 rounded-full bg-saffron-100 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-navy-100 blur-2xl" />
          <div className="relative overflow-hidden rounded-3xl border-8 border-white shadow-2xl">
            <div className="relative aspect-video">
              <iframe
                src="https://www.youtube-nocookie.com/embed/FCbu5Awgooo"
                title="CURAJ Incubation Foundation — introduction video"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <div className="relative mx-auto -mt-8 flex w-fit items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-xl ring-1 ring-black/5">
            <img src="/CURAJ Logo.png" alt="" className="h-10 w-10 object-contain" />
            <div>
              <p className="text-sm font-bold text-navy-800">Central University of Rajasthan</p>
              <p className="text-xs text-muted-foreground">Bandarsindri, Kishangarh, Ajmer</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
