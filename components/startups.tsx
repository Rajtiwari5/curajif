"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Building2 } from "lucide-react"

export default function Startups() {
  const [showAll, setShowAll] = useState(false)

  const startups = [
    {
      name: "MaheTri Private Limited",
      logo: "/images/mahetri-logo.png",
      description: "MaheTri specializes in handcrafted leather goods and accessories, blending traditional family craftsmanship with modern design and durable stitching.",
      category: "Leather Goods & accessories",
      founded: "2022",
      status: "Series A",
      link: "https://mahetri.com",
    },
    {
      name: "Piro Space Metaverse",
      logo: "/images/piro-space-logo.png",
      description: "Piro Space is a Metaverse as a Service platform that helps businesses and individuals create, manage, and monetize their own metaverses.",
      category: "Technology, Information and Internet",
      founded: "2022",
      status: "Seed",
      link: "https://pirospace.com",
    },
    {
      name: "Techtaru Digital LLP",
      logo: "/images/techtaru-logo.png",
      description: "Zoop AI is an all-in-one content creation platform that blends AI and human creativity to help individuals and businesses design, scale, and publish high-quality content quickly and efficiently.",
      category: "AI",
      founded: "2022",
      status: "Pre-Seed",
      link: "https://www.linkedin.com/company/zoop-ai/about/",
    },
    {
      name: "IPOSIS WORLDWIDE SECURITY SERVICES PRIVATE LIMITED",
      logo: "/images/iposis-logo.png",
      description: "IPOSIS WORLDWIDE offers comprehensive security solutions including guards, surveillance, personal protection, consultancy, event security, and patrolling services for individuals and organizations.",
      category: "Security Solutions",
      founded: "2022",
      status: "Series A",
      link: "https://iposis.com",
    },
    {
      name: "MARKANDEYA BIOTECHNOLOGIES PRIVATE LIMITED",
      logo: "/images/markandeya-logo.png",
      description: "Markandeya Biotechnologies is a pharmaceutical company blending Ayurveda with modern biotechnology to advance healthcare and support young researchers in innovative scientific pursuits.",
      category: "Bio-Tech",
      founded: "2022",
      status: "Series A",
      link: "https://mkdbiotech.com"
    },
    {
      name: "Mindery Technologies Private Limited",
      logo: "/images/mindery-logo.png",
      description: "Mindery is India’s first live, lifestyle-based wellness platform offering an all-in-one app and MIND Labs concept to transform any space into a wellness zone for holistic well-being.",
      category: "Healthcare & Wellness",
      founded: "2020",
      status: "Series A",
      link: "https://minderytech.com"
    },
    {
      name: "The Scout Tales",
      logo: "/images/scout-tales-logo.png",
      description: "Scout Tales is a one-stop tour operator offering curated travel experiences that blend natural wonders with modern escapes, ensuring safety, fun, and personalized service by a professional team.",
      category: "Travel & Tourism",
      founded: "2018",
      status: "Series A",
      link: "https://thescouttales.com"
    },
    {
      name: "Sirus Infotech Private Limited",
      logo: "/images/sirus-infotech-logo.png",
      description: "Sirus Infotech delivers innovative, customer-focused IT solutions that align with your business goals, empowering growth through tailored software development and strategic digital support.",
      category: "IT solutions And Education",
      founded: "2021",
      status: "Seed",
      link: "https://sirusinfotech.com"
    }
  ]

  const visible = showAll ? startups : startups.slice(0, 6)

  return (
    <section className="bg-slate-50 py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">Our portfolio</p>
            <h2 className="mt-3 text-3xl font-extrabold text-navy-800 md:text-4xl">Startups we&apos;re proud of</h2>
            <p className="mt-4 text-lg text-slate-600">
              Founders who grew through CIF@CURAJ — across biotech, AI, security, wellness, travel and more.
            </p>
          </div>
          <p className="text-sm font-semibold text-navy-700">
            <span className="text-3xl font-extrabold text-navy-800">52+</span> startups incubated
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <a
              key={s.name}
              href={s.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-3xl border bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-navy-100 hover:shadow-xl"
            >
              <div className="flex items-start gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-white p-2">
                  {s.logo ? (
                    <Image src={s.logo} alt={`${s.name} logo`} fill sizes="64px" className="object-contain p-1.5" />
                  ) : (
                    <Building2 className="h-6 w-6 text-slate-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 font-bold capitalize leading-snug text-navy-800">{s.name.toLowerCase()}</h3>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">
                    {s.category} · Since {s.founded}
                  </p>
                </div>
              </div>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-slate-600">{s.description}</p>
              <div className="mt-auto flex items-center justify-between pt-6">
                <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">{s.status}</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-navy-700 group-hover:text-saffron-600">
                  Visit <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

        {startups.length > 6 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border-2 border-navy-700 px-7 py-3 font-semibold text-navy-700 transition hover:bg-navy-700 hover:text-white"
            >
              {showAll ? "Show fewer" : `View all ${startups.length} startups`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
