import Link from "next/link"
import { Rocket, Users, IndianRupee, BookOpen, Monitor, Network } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Checks, Ico, Fellowships, CtaBand } from "@/components/site-ui"
import { updates, formatDate } from "@/lib/updates"

export const metadata = {
  title: "Programs",
  description: "Incubation tracks, mentorship, funding support, fellowships and workshops at CURAJ Incubation Foundation.",
}

const programs = [
  {
    slug: "accelerator",
    icon: Rocket,
    title: "Accelerator Program",
    text: "An intensive 3-month track to fast-track early-stage startups with mentorship, funding and resources.",
    features: ["Weekly mentor sessions", "Seed funding support", "Demo day presentation"],
    flagship: true,
  },
  {
    slug: "mentorship",
    icon: Users,
    title: "Mentorship Network",
    text: "Connect with industry experts, faculty and successful founders for focused, practical guidance.",
    features: ["1-on-1 mentoring", "Domain expertise", "Network access"],
  },
  {
    slug: "funding",
    icon: IndianRupee,
    title: "Funding Support",
    text: "Navigate grants, fellowships, angel investors and venture capital, including DST and BIRAC schemes.",
    features: ["Grant applications", "Investor introductions", "Pitch preparation"],
  },
  {
    slug: "workshops",
    icon: BookOpen,
    title: "Workshops & Training",
    text: "Design thinking, proposal writing and business skills sessions led by practitioners.",
    features: ["Design Thinking Workshops", "Proposal writing", "Legal & compliance"],
  },
  {
    slug: "co-working",
    icon: Monitor,
    title: "Co-working Space",
    text: "A modern workspace on campus with everything your team needs to collaborate and grow.",
    features: ["Dedicated desks", "Meeting rooms", "High-speed internet"],
  },
  {
    slug: "alumni",
    icon: Network,
    title: "Alumni Network",
    text: "Join a thriving community of founders and keep learning from your peers.",
    features: ["Networking events", "Peer support", "Partnership opportunities"],
  },
]

export default function ProgramsPage() {
  const recent = updates.filter((u) => ["Achievement", "Event", "In the news"].includes(u.category)).slice(0, 3)

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Programs"
          title="Every stage of the journey,"
          highlight="supported"
          description="Incubation tracks, mentorship, funding support, fellowships and hands-on workshops, from first idea to funded startup."
          image="/media/expo.webp"
          imageAlt="Founders presenting at a startup expo at CURAJ"
          badges={["Accelerator", "E-YUVA fellowships", "Design Thinking Workshops", "Hackathons"]}
          crumbs={[{ href: "/programs", label: "Programs" }]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Programs & services"
              title={
                <>
                  Choose the track that fits <em>where you are</em>
                </>
              }
              text="Six ways to work with the foundation. Each program page explains the format, duration and what you get."
            >
              <Link className="btn btn-primary" href="/apply">
                Apply for incubation
              </Link>
            </SectionHead>
            <div className="cells c3">
              {programs.map((p) => (
                <Link key={p.slug} className="card" href={`/programs/${p.slug}`}>
                  <div className="card-top">
                    <Ico icon={p.icon} />
                    {p.flagship && <span className="tag sm amber">Flagship</span>}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <Checks items={p.features} />
                  <span className="spacer" />
                  <span className="more">Explore program</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Fellowships · with BIRAC & DBT"
              title={
                <>
                  E-YUVA &amp; Innovation <em>Fellowships</em>
                </>
              }
              text="Paid research fellowships at CURAJ's E-YUVA Centre for students and researchers turning ideas into translational research."
            >
              <Link className="more" href="/e-yuva">
                Everything about the E-YUVA Centre
              </Link>
            </SectionHead>
            <Fellowships />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Workshops & competitions"
              title={
                <>
                  Recent sessions and <em>wins</em>
                </>
              }
            >
              <Link className="more" href="/news">
                All news
              </Link>
            </SectionHead>
            <div className="cells c3">
              {recent.map((u) => (
                <Link key={u.id} className="card" href={`/news#${u.id}`}>
                  <div className="meta">
                    <span className="tag sm">{u.category}</span>
                    <time dateTime={u.date}>{formatDate(u.date)}</time>
                  </div>
                  <h3>{u.title}</h3>
                  <p>{u.summary}</p>
                  <span className="spacer" />
                  <span className="more">Read the update</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
