import { ArrowUpRight, CalendarDays, Leaf, Sprout, Recycle } from "lucide-react"
import { igLink, formatDate } from "@/lib/updates"

// Featured reel from @curaj_ifs (12 Nov 2026): Avinya Vegan Leather at ESTIC 2026.
// The video file is saved in /public/videos so it plays directly on the site.
const reel = {
  id: "DfrAWGezwKd",
  kind: "reel",
  date: "2026-11-12",
  video: "/videos/estic-2026-avinya.mp4",
  poster: "/instagram/DfrAWGezwKd.jpg",
  title: "CURAJ Incubation Foundation at ESTIC 2026",
  intro:
    "Avinya Vegan Leather, a startup supported by CURAJ Incubation Foundation, Central University of Rajasthan, took part in the prestigious Emerging Science, Technology and Innovation Conclave (ESTIC 2026).",
  body: [
    "At the conclave, Avinya presented its eco-friendly vegan leather technology, made from agricultural waste such as wheat and rice straw. The work shows how farm waste can be turned into sustainable products while protecting the environment.",
    "We thank Prof. Anand Bhalerao, Hon'ble Vice-Chancellor, Central University of Rajasthan, whose vision and constant encouragement have been central to building CURAJ Incubation Foundation and a strong culture of innovation and entrepreneurship on campus.",
    "Dr. Akhil Agrawal, Director, CURAJ Incubation Foundation, was invited to ESTIC 2026. His guidance and active involvement continue to strengthen the Foundation and help students and aspiring entrepreneurs turn ideas into meaningful innovations.",
  ],
  closing:
    "This is not just a milestone for one startup, but a reflection of the growing culture of innovation and entrepreneurship at CURAJ.",
  points: [
    { icon: Recycle, text: "Leather made from wheat & rice straw" },
    { icon: Sprout, text: "Agricultural waste turned into products" },
    { icon: Leaf, text: "Sustainable, eco-friendly material" },
  ],
}

export default function FeaturedReel() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16">
          {/* Video */}
          <div className="mx-auto w-full max-w-[380px]">
            <div className="overflow-hidden rounded-3xl bg-navy-800 shadow-2xl ring-1 ring-black/5">
              <video
                className="aspect-[9/16] w-full bg-black object-cover"
                src={reel.video}
                poster={reel.poster}
                controls
                playsInline
                preload="metadata"
              >
                Your browser does not support video playback.
              </video>
            </div>
          </div>

          {/* Description */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Featured video</p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">{reel.title}</h2>
            <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <CalendarDays className="h-4 w-4" /> {formatDate(reel.date)} · Startup showcase
            </p>

            <p className="mt-6 text-lg font-medium leading-relaxed text-slate-700">{reel.intro}</p>

            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {reel.points.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5 rounded-2xl border bg-slate-50 p-4 text-sm font-semibold text-navy-800">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-saffron-500" />
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              {reel.body.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <p className="mt-6 border-l-4 border-saffron-500 pl-4 font-semibold text-navy-800">{reel.closing}</p>

            <a
              href={igLink(reel)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-navy-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
            >
              Watch on Instagram <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
