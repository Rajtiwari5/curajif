import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Photo, Leaders, CtaBand } from "@/components/site-ui"
import { milestones } from "@/lib/updates"

export const metadata = {
  title: "About Us",
  description:
    "The story, objectives and milestones of CURAJ Incubation Foundation, the Section 8 incubator of the Central University of Rajasthan.",
}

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
          eyebrow="About the foundation"
          title="Nurturing innovators at the"
          highlight="Central University of Rajasthan"
          description="A Section 8 incubation foundation helping students, faculty and grassroots innovators turn ideas into prototypes and ventures."
          image="/media/nsse-wide.webp"
          imageAlt="The decorated stage at NSSE-2024, the National Symposium on Startup and Entrepreneurship, at CURAJ"
          imageRatio="4 / 3"
          badges={["DST–NIDHI supported", "BIRAC E-YUVA Centre", "Est. 2022"]}
          crumbs={[{ href: "/about", label: "About" }]}
        />

        <section className="sec">
          <div className="wrap split top">
            <div className="prose">
              <span className="eyebrow">Our story</span>
              <h2>
                Set up to identify, encourage and foster <em>entrepreneurial talent</em>
              </h2>
              <p className="lead">
                CIF@CURAJ was set up under the guidance of the Hon&rsquo;ble Vice-Chancellor with the aim of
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
            <div className="stack">
              <Photo src="/media/session.webp" alt="Students at an innovation session in the CURAJ auditorium" className="wide" />
              <div className="cells c2">
                <div className="card">
                  <h3>DST–NIDHI supported</h3>
                  <p>Part of the Department of Science &amp; Technology&apos;s NIDHI incubation ecosystem.</p>
                </div>
                <div className="card">
                  <h3>VIBRANT programme</h3>
                  <p>Regional outreach through Design Thinking Workshops and sensitisation sessions.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Core objectives"
              title={
                <>
                  Building a strong innovation ecosystem at <em>CURAJ</em>
                </>
              }
              text="Five commitments guide every program, workshop and incubation decision at the foundation."
            />
            <div className="cells c3">
              {objectives.map((o, i) => (
                <article key={o.title} className="card">
                  <span className="num">0{i + 1}</span>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </article>
              ))}
              <Photo
                src="/media/community.webp"
                alt="Young participants holding their certificates at NSSE-2024"
                className="cell-photo"
              />
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap split top">
            <div>
              <span className="eyebrow">Our journey</span>
              <h2 className="h-gap">
                From campus sessions to a <em>national-scheme</em> incubator
              </h2>
              <ol className="tl">
                {milestones.map((m) => (
                  <li key={m.year}>
                    <b>{m.year}</b>
                    <p>{m.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="sticky">
              <span className="eyebrow">Impact in numbers</span>
              <h2 className="h-gap">
                What the foundation has <em>delivered</em>
              </h2>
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

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Leadership"
              title={
                <>
                  Guided by the university&apos;s <em>leadership</em>
                </>
              }
              text="The foundation is chaired by the Vice-Chancellor of the Central University of Rajasthan."
            >
              <Link className="more" href="/team">
                Meet the full team
              </Link>
            </SectionHead>
            <Leaders />
          </div>
        </section>

        <section className="sec on-dark band">
          <div className="wrap">
            <SectionHead
              eyebrow="The university"
              title={
                <>
                  Central University of <em>Rajasthan</em>
                </>
              }
              text="Established in 2009 by an Act of Parliament on the Jaipur–Ajmer highway at Kishangarh, Ajmer."
            >
              <a className="more" href="https://www.curaj.ac.in/" target="_blank" rel="noopener noreferrer">
                Visit curaj.ac.in
              </a>
            </SectionHead>
            <div className="stats boxed">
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
