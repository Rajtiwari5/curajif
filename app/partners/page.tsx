import Link from "next/link"
import { Landmark, Briefcase, BookOpen, IndianRupee } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Checks, Ico, SupporterLogos, CtaBand } from "@/components/site-ui"
import { ecosystemPartners } from "@/lib/updates"

export const metadata = { title: "Partners" }

const partnerships = [
  {
    icon: Landmark,
    title: "Government partnership",
    text: "Collaborate with government bodies to support policy development and public sector innovation.",
    features: ["Policy development", "Regulatory support", "Grant programs"],
  },
  {
    icon: Briefcase,
    title: "Corporate partnership",
    text: "Strategic partnerships with corporations for technology, mentorship and funding opportunities.",
    features: ["Technology integration", "Mentorship programs", "Market access"],
  },
  {
    icon: BookOpen,
    title: "Academic partnership",
    text: "Partner with universities and research institutions for knowledge exchange and talent development.",
    features: ["Research collaboration", "Faculty programs", "Joint publications"],
  },
  {
    icon: IndianRupee,
    title: "Investment partnership",
    text: "Connect with our network as an investor to discover promising startups.",
    features: ["Deal flow access", "Due diligence support", "Portfolio support"],
  },
]

export default function PartnersPage() {
  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Partners"
          title="Backed by India's innovation ecosystem"
          description="Government bodies, academic institutions and industry partners who make our fellowships, centre and programs possible."
          badges={["BIRAC", "DBT", "DST NIDHI-iTBI", "VIBRANT"]}
          crumbs={[
            { href: "/about", label: "About" },
            { href: "/partners", label: "Partners" },
          ]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Working together now"
              title="Our active ecosystem partners"
              text="The bodies behind our current fellowships, centre and outreach."
            />
            <div className="g4">
              {ecosystemPartners.map((p) => (
                <article key={p.name} className="card">
                  <h3>{p.name}</h3>
                  <p className="small" style={{ fontWeight: 600, color: "var(--navy-2)" }}>
                    {p.full}
                  </p>
                  <p>{p.note}.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow="Supported by" title="Government and institutional supporters" />
            <SupporterLogos />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Become a partner"
              title="Ways to work with CIF@CURAJ"
              text="Join our ecosystem and help shape innovation and entrepreneurship in the region."
            >
              <Link className="btn btn-navy" href="/contact">
                Partnership enquiry
              </Link>
            </SectionHead>
            <div className="g4">
              {partnerships.map((p) => (
                <article key={p.title} className="card">
                  <Ico icon={p.icon} />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <Checks items={p.features} />
                </article>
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
