import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import ContactForm from "@/components/contact-form"
import { Shell, SectionHead, CtaBand } from "@/components/site-ui"

export const metadata = { title: "Contact" }

const MAP_URL = "https://www.google.com/maps/search/Central+University+of+Rajasthan+Bandarsindri"

const routes = [
  {
    title: "By train",
    rows: [
      ["Kishangarh Railway Station", "24 km"],
      ["Ajmer Railway Station", "48 km"],
      ["Jaipur Railway Station", "87 km"],
    ],
  },
  {
    title: "By bus",
    rows: [
      ["Kishangarh Bus Stand", "20 km"],
      ["Ajmer Bus Stand", "47 km"],
      ["Jaipur Bus Stand", "93 km"],
    ],
  },
]

export default function ContactPage() {
  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Contact"
          title="Let's talk about your idea"
          description="Questions about incubation, fellowships, events or partnerships — our team will get back to you."
          image="/img6.jpg"
          crumbs={[{ href: "/contact", label: "Contact" }]}
        />

        <section className="sec">
          <div className="wrap split wide top">
            <div>
              <span className="eyebrow">Send us a message</span>
              <h2 style={{ marginBottom: 24 }}>We&apos;ll get back to you as soon as possible</h2>
              <ContactForm />
            </div>
            <div className="info">
              <div>
                <h3>Email</h3>
                <p>
                  <a href="mailto:contact@curajif.in">contact@curajif.in</a>
                  <br />
                  <a href="mailto:ia.cif@curaj.ac.in">ia.cif@curaj.ac.in</a>
                </p>
              </div>
              <div>
                <h3>Phone</h3>
                <p>
                  <a href="tel:+918890632934">+91 88906 32934</a>
                </p>
              </div>
              <div>
                <h3>Address</h3>
                <p>
                  CURAJ Incubation Foundation, SP4 Building
                  <br />
                  NH-8, Bandarsindri, Tehsil Kishangarh
                  <br />
                  Ajmer, Rajasthan 305817
                </p>
                <p style={{ marginTop: 8 }}>
                  <a href={MAP_URL} target="_blank" rel="noopener noreferrer">
                    Get directions &#8599;
                  </a>
                </p>
              </div>
              <div>
                <h3>Office hours</h3>
                <dl className="kv">
                  <dt>Monday – Friday</dt>
                  <dd>9:00 AM – 6:00 PM</dd>
                  <dt>Saturday</dt>
                  <dd>10:00 AM – 4:00 PM</dd>
                  <dt>Sunday</dt>
                  <dd>Closed</dd>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <SectionHead
              eyebrow="Find us"
              title="Getting to the campus"
              text="CURAJ Incubation Foundation is accessible by road, rail and air. 24-hour bus services run from Jaipur and Ajmer."
            />
            <div className="g3">
              <article className="card">
                <h3>By car</h3>
                <p>
                  The University is about 1.5 km from National Highway-8 (NH-8). Free parking is available in the
                  university parking lot.
                </p>
              </article>
              {routes.map((r) => (
                <article key={r.title} className="card">
                  <h3>{r.title}</h3>
                  <dl className="kv">
                    {r.rows.map(([place, km]) => (
                      <div key={place} style={{ display: "contents" }}>
                        <dt>{place}</dt>
                        <dd>{km}</dd>
                      </div>
                    ))}
                  </dl>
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
