import Link from "next/link"
import { Wrench, FlaskConical, Monitor, DoorOpen, Mic, Network } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Checks, Ico, Photo, CtaBand } from "@/components/site-ui"

export const metadata = {
  title: "Facilities",
  description: "Fabrication lab, biotechnology lab, co-working space and meeting rooms at CURAJ Incubation Foundation.",
}

const spaces = [
  {
    icon: Wrench,
    title: "Prototyping & Fabrication Lab",
    text: "Turn ideas into real-world prototypes with in-house fabrication machines, open to students, researchers and founders.",
    features: ["3D Printer (FDM)", "Laser Engraver", "CNC Router", "Design-to-prototype support"],
  },
  {
    icon: FlaskConical,
    title: "Biotechnology Lab",
    text: "Life-science research space for E-YUVA and Innovation fellows.",
    features: ["Translational research", "Faculty mentoring", "Linked to the E-YUVA Centre"],
  },
  {
    icon: Monitor,
    title: "Co-working Space",
    text: "Open collaborative workspace with hot desks and dedicated areas for focused work.",
    features: ["Hot desks", "Dedicated desks", "Team areas", "Quiet zones"],
  },
  {
    icon: DoorOpen,
    title: "Meeting Rooms",
    text: "Meeting rooms equipped for presentations, reviews and mentor sessions.",
    features: ["AV equipment", "Video conferencing", "Whiteboards"],
  },
  {
    icon: Mic,
    title: "Event Space",
    text: "Flexible space for workshops, seminars and networking events.",
    features: ["Stage & lighting", "Sound system", "Flexible seating"],
  },
  {
    icon: Network,
    title: "Connectivity & Access",
    text: "On-campus location connected to Jaipur, Ajmer and Kishangarh.",
    features: ["High-speed internet", "Free parking", "Power backup"],
  },
]

export default function FacilitiesPage() {
  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Facilities"
          title="Labs, workspace and support to build"
          highlight="what's next"
          description="Prototype development, biotech research space and incubation desks on the CURAJ campus at Kishangarh, Ajmer."
          image="/media/cowork.webp"
          imageAlt="Co-working desks at CURAJ Incubation Foundation"
          badges={["Prototype development", "Biotechnology lab", "Incubation spaces"]}
          crumbs={[
            { href: "/about", label: "About" },
            { href: "/facilities", label: "Facilities" },
          ]}
        />

        <section className="sec">
          <div className="wrap split">
            <div className="prose">
              <span className="eyebrow">BIRAC-supported</span>
              <h2>
                The E-YUVA Centre at <em>CURAJ</em>
              </h2>
              <p className="lead">
                In 2026 CURAJ was selected as a newly established BIRAC E-YUVA Centre. It promotes research, innovation
                and startup development in life sciences and biotechnology.
              </p>
              <p>The centre hosts fellows, mentoring sessions and proposal-writing workshops, alongside:</p>
              <Checks
                items={[
                  "Biotechnology lab for E-YUVA and Innovation fellows",
                  "Fabrication and prototyping facilities",
                  "Desks and meeting rooms for budding startups",
                ]}
              />
              <Link className="more" href="/e-yuva">
                Explore the E-YUVA Centre
              </Link>
            </div>
            <Photo
              src="/instagram/DfoZUWPRuUp.jpg"
              alt="Prototyping and fabrication facilities at CIF@CURAJ: 3D printer, laser engraver and CNC router"
              className="tall narrow"
            />
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Our spaces"
              title={
                <>
                  Explore the <em>facilities</em>
                </>
              }
              text="From collaborative workspace to specialised labs, everything a young venture needs on one campus."
            />
            <div className="cells c3">
              {spaces.map((s) => (
                <article key={s.title} className="card">
                  <Ico icon={s.icon} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Checks items={s.features} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap split top">
            <div className="prose">
              <span className="eyebrow">Visit us</span>
              <h2>
                See the facilities <em>in person</em>
              </h2>
              <p>
                Schedule a guided tour with our team to see the labs and workspace and ask questions. Group visits for
                organisations, universities and investor groups are available by appointment.
              </p>
              <div className="btns">
                <Link className="btn btn-primary" href="/contact">
                  Schedule a visit
                </Link>
              </div>
              <Photo src="/media/office.webp" alt="The CIF@CURAJ office on campus" className="wide" />
            </div>
            <div className="info">
              <div>
                <h3>Address</h3>
                <p>
                  CURAJ Incubation Foundation, SP4 Building
                  <br />
                  NH-8, Bandarsindri, Tehsil Kishangarh
                  <br />
                  Ajmer, Rajasthan 305817
                </p>
              </div>
              <div>
                <h3>Tour hours</h3>
                <dl className="kv">
                  <dt>Monday – Friday</dt>
                  <dd>9:00 AM – 5:00 PM</dd>
                  <dt>Saturday</dt>
                  <dd>10:00 AM – 2:00 PM</dd>
                  <dt>Sunday</dt>
                  <dd>By appointment</dd>
                </dl>
              </div>
              <div>
                <h3>Contact</h3>
                <p>
                  <a href="mailto:contact@curajif.in">contact@curajif.in</a>
                  <br />
                  <a href="tel:+918890632934">+91 88906 32934</a>
                </p>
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
