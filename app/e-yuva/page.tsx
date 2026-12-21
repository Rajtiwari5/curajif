import Link from "next/link"
import { Lightbulb, FlaskConical, Users } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Ico, Fellowships, PersonCard, CtaBand } from "@/components/site-ui"
import { eyuva, formatDate, isOpen, leadership } from "@/lib/updates"

export const metadata = {
  title: "BIRAC E-YUVA Centre",
  description: "Paid fellowships, research grants and mentoring for young life-science innovators at CURAJ's BIRAC E-YUVA Centre.",
}

const pillars = [
  { icon: Lightbulb, title: "Ideas to research", text: "Funded projects for students and young researchers." },
  { icon: FlaskConical, title: "Lab access", text: "Biotech and prototyping facilities on campus." },
  { icon: Users, title: "Mentoring", text: "Faculty mentors and incubation support." },
]

export default function EYuvaPage() {
  const callOpen = isOpen({ deadline: eyuva.call2026.closes })
  const contactPhoto = leadership.find((l) => l.name === eyuva.contact.name)?.image

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="BIRAC E-YUVA Centre"
          title="Take your research"
          highlight="beyond ideas"
          description="CURAJ has been selected as a newly established BIRAC E-YUVA Centre, empowering young researchers to take on value-added, innovative translational research."
          image="/media/eyuva-seminar.webp"
          imageAlt="Speakers at a BIRAC E-YUVA Centre seminar at CURAJ"
          badges={[
            "Supported by BIRAC & DBT",
            callOpen ? `2026 call open until ${formatDate(eyuva.call2026.closes)}` : "2026 call closed",
          ]}
          crumbs={[
            { href: "/programs", label: "Programs" },
            { href: "/e-yuva", label: "E-YUVA Centre" },
          ]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="A new milestone for CURAJ"
              title={
                <>
                  What the E-YUVA Centre <em>means</em>
                </>
              }
              text="BIRAC's E-YUVA scheme is about empowering youth to undertake value-added, innovative translational research. As an E-YUVA Centre, CURAJ hosts funded fellows, awards research grants and mentors teams toward products and ventures."
            />
            <div className="cells c3">
              {pillars.map((p) => (
                <article key={p.title} className="card">
                  <Ico icon={p.icon} />
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Fellowships"
              title={
                <>
                  Two ways to <em>join</em>
                </>
              }
              text={callOpen ? undefined : "The 2026 call has closed. The details below show what each fellowship offered."}
            >
              <a className="btn btn-outline" href={eyuva.call2026.applyAt} target="_blank" rel="noopener noreferrer">
                {callOpen ? "Apply via BIRAC" : "Visit BIRAC"}
              </a>
            </SectionHead>
            <Fellowships />
          </div>
        </section>

        <section className="sec">
          <div className="wrap split top">
            <div>
              <span className="eyebrow">2026 at a glance</span>
              <h2 className="h-gap">
                E-YUVA <em>timeline</em>
              </h2>
              <ol className="tl">
                {eyuva.timeline.map((t) => (
                  <li key={t.date}>
                    <b>{formatDate(t.date)}</b>
                    <p>{t.label}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="sticky">
              <span className="eyebrow">Contact</span>
              <h2 className="h-gap">
                Questions about <em>E-YUVA?</em>
              </h2>
              <PersonCard row name={eyuva.contact.name} role={eyuva.contact.title} bio={eyuva.contact.email} image={contactPhoto} />
              <div className="btns h-gap-top">
                <a className="btn btn-navy" href={`mailto:${eyuva.contact.email}`}>
                  Email the centre
                </a>
                <Link className="btn btn-outline" href="/careers">
                  Work at the centre
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
