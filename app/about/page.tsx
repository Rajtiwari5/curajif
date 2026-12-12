import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Photo, CtaBand } from "@/components/site-ui"
import { milestones } from "@/lib/updates"

export const metadata = { title: "About Us" }

const objectives = [
  {
    title: "Fostering an innovative ecosystem",
    text: "To develop a friendly innovation ecosystem among faculty, staff and students, where stakeholders remain motivated to innovate in any area of interest, beyond the boundaries of departments.",
  },
  {
    title: "Innovation & startup training",
    text: "To train and educate faculty and students about the various aspects of innovation and startups.",
  },
  {
    title: "Implementing the National Innovation & Startup Policy",
    text: "To establish and adopt a functional National Innovation and Startup Policy for students and faculty at CURAJ.",
  },
  {
    title: "Building a vibrant startup ecosystem",
    text: "To create a local innovation ecosystem and startup-supporting mechanism, with a functional system for scouting ideas and pre-incubation.",
  },
  {
    title: "Connecting academia and grassroots innovators",
    text: "To facilitate interaction between the teaching and student communities and grassroots innovators, and mentor them to transfer technology to society.",
  },
]

const impact = [
  { value: "52+", label: "Startups incubated" },
  { value: "83%", label: "Startups still operating after 3 years" },
  { value: "₹7.95 Cr+", label: "Raised by portfolio companies" },
  { value: "500+", label: "Jobs created" },
]

const university = [
  { value: "2009", label: "Established by an Act of Parliament" },
  { value: "518", label: "Acre campus at Kishangarh" },
  { value: "A++", label: "NAAC accreditation" },
  { value: "12", label: "Schools · 36 departments" },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="About CIF@CURAJ"
          title="Nurturing innovators at the"
          highlight="Central University of Rajasthan"
          description="A Section 8 incubation foundation helping students, faculty and grassroots innovators turn ideas into prototypes and ventures."
          image="/admin-building.jpg"
          badges={["DST–NIDHI supported", "BIRAC E-YUVA Centre", "Est. 2022"]}
          crumbs={[{ href: "/about", label: "About" }]}
        />

        <section className="sec">
          <div className="wrap split top">
            <div className="prose">
              <span className="eyebrow">Our story</span>
              <h2>Set up to identify, encourage and foster entrepreneurial talent</h2>
              <p>
                CIF@CURAJ was set up under the guidance of the Hon&rsquo;ble Vice Chancellor with the aim of
                identifying, encouraging and fostering entrepreneurial talent within the university as well as the
                surrounding areas.
              </p>
              <p>
                Since 2022, CIF@CURAJ has conducted sessions on innovation, startups and entrepreneurship to build an
                entrepreneurial mindset among faculty and students. Its primary mandate is to encourage, inspire and
                nurture young students by supporting them to work with new ideas and transform them into prototypes
                while they are on campus.
              </p>
              <p>
                The foundation also makes concerted efforts to identify grassroots innovators from neighbouring
                villages in domains such as agriculture and engineering. In the academic year 2023–24, CURAJ Incubation
                Foundation was set up as a Section 8 company to run a full-fledged incubation centre, with a
                fabrication lab, a biotechnology lab and incubation spaces for budding startups.
              </p>
            </div>
            <div>
              <Photo src="/img13.jpeg" alt="Innovation event at the CURAJ auditorium" />
              <div className="g2" style={{ marginTop: 24, gap: 16 }}>
                <div className="card" style={{ padding: 18 }}>
                  <h3 style={{ fontSize: "1rem" }}>DST–NIDHI supported</h3>
                  <p className="small">
                    Part of the Department of Science &amp; Technology&apos;s NIDHI incubation ecosystem.
                  </p>
                </div>
                <div className="card" style={{ padding: 18 }}>
                  <h3 style={{ fontSize: "1rem" }}>VIBRANT programme</h3>
                  <p className="small">
                    Regional outreach through Design Thinking Workshops and sensitisation sessions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow="Core objectives" title="Building a strong innovation ecosystem at CURAJ" />
            <div className="g3">
              {objectives.map((o, i) => (
                <article key={o.title} className="card">
                  <span className="num">0{i + 1}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap split top">
            <div>
              <span className="eyebrow">Our journey</span>
              <h2 style={{ marginBottom: 28 }}>From campus sessions to a national-scheme incubator</h2>
              <ol className="tl">
                {milestones.map((m) => (
                  <li key={m.year}>
                    <b>{m.year}</b>
                    <p>{m.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <span className="eyebrow">Impact in numbers</span>
              <h2 style={{ marginBottom: 28 }}>What the foundation has delivered</h2>
              <div className="stats two">
                {impact.map((s) => (
                  <div key={s.label}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <SectionHead
              eyebrow="The university"
              title="Central University of Rajasthan"
              text="Established in 2009 by an Act of Parliament on the Jaipur–Ajmer highway at Kishangarh, Ajmer."
            >
              <Link className="more" href="/team">
                Meet our team
              </Link>
            </SectionHead>
            <div className="stats">
              {university.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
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
