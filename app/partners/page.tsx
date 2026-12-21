import Link from "next/link"
import { Landmark, Briefcase, BookOpen, IndianRupee } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Checks, Ico, SupporterLogos, CtaBand } from "@/components/site-ui"
import { ecosystemPartners } from "@/lib/updates"

export const metadata = {
  title: "Partners",
  description: "BIRAC, DBT, DST NIDHI-iTBI and the partners behind CURAJ Incubation Foundation.",
}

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
          title="Backed by India's"
          highlight="innovation ecosystem"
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
              title={
                <>
                  Our active <em>ecosystem partners</em>
                </>
              }
              text="The bodies behind our current fellowships, centre and outreach."
            />
            <div className="cells c4">
              {ecosystemPartners.map((p) => (
                <article key={p.name} className="card partner">
                  <div className="partner-logo">
                    {p.logo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.logo} alt="" loading="lazy" />
                    ) : (
                      <span>{p.name.split(" ")[0]}</span>
                    )}
                  </div>
                  <h3>{p.name}</h3>
                  <p className="partner-full">{p.full}</p>
                  <p>{p.note}.</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sand tight">
          <div className="wrap backed">
            <p>Government and institutional supporters of CIF@CURAJ</p>
            <SupporterLogos />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Become a partner"
              title={
                <>
                  Ways to work with <em>CIF@CURAJ</em>
                </>
              }
              text="Join our ecosystem and help shape innovation and entrepreneurship in the region."
            >
              <Link className="btn btn-primary" href="/contact">
                Partnership enquiry
              </Link>
            </SectionHead>
            <div className="cells c4">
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
