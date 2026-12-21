import Link from "next/link"
import { notFound } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, Checks, SectionHead, CtaBand } from "@/components/site-ui"

const programs = [
  {
    slug: "accelerator",
    title: "Accelerator",
    description: "Intensive 3-month program designed to fast-track your startup with mentorship, funding, and resources.",
    features: ["Weekly mentor sessions", "Seed funding support", "Demo day presentation", "Workspace access", "Legal & compliance aid", "Cloud credits"],
    about: "Our Accelerator Program is designed for early-stage startups looking to scale rapidly. Over the course of 3 months, you'll receive intensive mentorship, workspace, and access to our extensive network of investors and industry experts. We focus on product-market fit, scalable growth strategies, and fundraising preparation to ensure your venture is ready for the next level.",
    image: "/media/expo.webp",
    imageAlt: "Founders presenting at a startup expo at CURAJ",
    stats: [["3 months", "Duration"], ["Hybrid", "Format"], ["Quarterly", "Intake"]],
  },
  {
    slug: "mentorship",
    title: "Mentorship",
    noun: "network",
    description: "Connect with industry experts and successful entrepreneurs who provide guidance and support.",
    features: ["1-on-1 mentoring", "Industry expertise", "Network access", "Monthly mixer events", "Goal tracking", "Peer groups"],
    about: "Get matched with experienced mentors who have successfully navigated the startup journey. Our mentorship network provides personalized guidance to help you overcome challenges and make strategic decisions. We carefully pair you with domain experts who understand your industry and can provide actionable advice.",
    image: "/media/banner-group.webp",
    imageAlt: "Mentors and participants together at a CIF@CURAJ event",
    stats: [["Ongoing", "Duration"], ["Virtual / in person", "Format"], ["Year-round", "Availability"]],
  },
  {
    slug: "funding",
    title: "Funding",
    noun: "support",
    description: "Access to various funding opportunities including grants, angel investors, and venture capital.",
    features: ["Grant applications", "Investor introductions", "Pitch preparation", "Financial modeling", "Term sheet review", "Valuation support"],
    about: "We help startups secure the capital they need to grow. From preparing your pitch deck to making introductions to our network of angel investors and VC firms, we support your fundraising efforts every step of the way. Our team assists with financial modeling, pitch coaching, and navigating term sheets.",
    image: "/media/award.webp",
    imageAlt: "An award presentation at a CIF@CURAJ event",
    stats: [["₹10L – ₹2Cr", "Funding range"], ["Equity / grants", "Format"], ["2–4 months", "Timeline"]],
  },
  {
    slug: "workshops",
    title: "Workshops &",
    noun: "training",
    description: "Regular educational sessions covering essential business skills and industry knowledge.",
    features: ["Business development", "Marketing strategies", "Legal compliance", "Product management", "Design thinking", "Financial literacy"],
    about: "Participate in our regular workshops and training sessions led by industry experts. Learn about crucial topics such as product-market fit, growth marketing, legal compliance, and financial management. These interactive sessions are designed to equip you with practical skills you can apply immediately to your business.",
    image: "/media/talk.webp",
    imageAlt: "A speaker presenting on bio-entrepreneurship at NSSE-2024",
    stats: [["Weekly", "Frequency"], ["Interactive", "Format"], ["2–4 hours", "Duration"]],
  },
  {
    slug: "co-working",
    title: "Co-working",
    noun: "space",
    description: "Modern workspace with all amenities to help your team collaborate and grow.",
    features: ["24/7 access", "Meeting rooms", "High-speed internet", "Event space", "Cafeteria", "Printing services"],
    about: "Work alongside other ambitious founders in our co-working space on campus. Enjoy 24/7 access, modern meeting rooms, high-speed internet, and a vibrant community atmosphere. Our space is designed to foster connections and provide a professional environment for your team to thrive.",
    image: "/media/cowork.webp",
    imageAlt: "Co-working desks at CURAJ Incubation Foundation",
    stats: [["24/7", "Access"], ["On campus", "Location"], ["100+ seats", "Capacity"]],
  },
  {
    slug: "alumni",
    title: "Alumni",
    noun: "network",
    description: "Join a thriving community of successful entrepreneurs and continue learning from peers.",
    features: ["Networking events", "Peer support", "Partnership opportunities", "Exclusive resources", "Mentorship roles", "Investor days"],
    about: "Even after you graduate from our programs, you remain part of our community. Connect with our alumni network to share experiences, find partnership opportunities, and continue your growth journey. Our alumni often return as mentors, investors, and partners, creating a powerful ecosystem of ongoing support.",
    image: "/media/community.webp",
    imageAlt: "Participants holding their certificates at NSSE-2024",
    stats: [["200+", "Members"], ["Quarterly", "Events"], ["Lifetime", "Access"]],
  },
]

type Params = { params: Promise<{ slug: string }> }

const nameOf = (p: (typeof programs)[number]) => `${p.title} ${p.noun ?? "program"}`

export const dynamicParams = false

export function generateStaticParams() {
  return programs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params
  const p = programs.find((x) => x.slug === slug)
  return p ? { title: nameOf(p), description: p.description } : {}
}

export default async function ProgramDetail({ params }: Params) {
  const { slug } = await params
  const p = programs.find((x) => x.slug === slug)
  if (!p) notFound()

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Program"
          title={p.title}
          highlight={p.noun ?? "program"}
          description={p.description}
          image={p.image}
          imageAlt={p.imageAlt}
          crumbs={[
            { href: "/programs", label: "Programs" },
            { href: `/programs/${p.slug}`, label: nameOf(p) },
          ]}
        >
          <Link className="btn btn-gold" href="/apply">
            Apply now
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            Ask a question
          </Link>
        </PageHero>

        <section className="sec">
          <div className="wrap split top">
            <div className="prose">
              <span className="eyebrow">About the program</span>
              <h2>
                How it <em>works</em>
              </h2>
              <p className="lead">{p.about}</p>
              <dl className="figs prog-figs">
                {p.stats.map(([value, label]) => (
                  <div key={label}>
                    <b>{value}</b>
                    <span>{label}</span>
                  </div>
                ))}
              </dl>
            </div>
            <div className="card">
              <h3>What you&apos;ll get</h3>
              <Checks items={p.features} />
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Keep exploring"
              title={
                <>
                  Other <em>programs</em>
                </>
              }
            >
              <Link className="more" href="/programs">
                All programs
              </Link>
            </SectionHead>
            <div className="cells c3">
              {[1, 2, 3].map((n) => {
                const o = programs[(programs.indexOf(p) + n) % programs.length]
                return (
                  <Link key={o.slug} className="card" href={`/programs/${o.slug}`}>
                    <h3>{nameOf(o)}</h3>
                    <p>{o.description}</p>
                    <span className="spacer" />
                    <span className="more">Explore program</span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
