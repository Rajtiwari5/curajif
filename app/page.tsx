import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import JourneySteps from "@/components/journey-steps"
import {
  Shell,
  SectionHead,
  Photo,
  Words,
  Thumb,
  PortfolioCell,
  FellowshipList,
  SupporterLogos,
  Leaders,
  Marquee,
  CtaBand,
} from "@/components/site-ui"
import { updates, formatDate } from "@/lib/updates"
import { startups } from "@/lib/startups"

const stats = [
  { value: "52+", label: "Startups incubated" },
  { value: "₹7.95 Cr+", label: "Funding facilitated" },
  { value: "300+", label: "Ideas developed" },
  { value: "83%", label: "Still operating after 3 years" },
]

const facts = [
  { value: "2009", label: "Established by an Act of Parliament" },
  { value: "518", label: "Acre campus at Kishangarh" },
  { value: "A++", label: "NAAC accreditation" },
  { value: "36", label: "Departments across 12 schools" },
]

type Vars = React.CSSProperties & Record<`--${string}`, string | number>

export default function Home() {
  const [latest, ...rest] = updates
  const headlines = rest.slice(0, 4)

  return (
    <>
      <Header />
      <Shell>
        <section className="hero on-dark">
          <div className="hero-stage">
            <figure className="hero-art">
              <div className="pan" data-parallax="0.06">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/main-building-2880.webp"
                  srcSet="/media/main-building-1280.webp 1280w, /media/main-building-2880.webp 2880w"
                  sizes="(max-width: 980px) 130vw, 90vw"
                  alt="The main building and gardens of the Central University of Rajasthan under a blue sky"
                  fetchPriority="high"
                />
              </div>
              <figcaption>Central University of Rajasthan</figcaption>
            </figure>
            <div className="wrap">
              <div className="hero-copy">
                <Link className="chip rise" style={{ "--i": 0 } as Vars} href={`/news#${latest.id}`}>
                  <b>New</b>
                  <span>{latest.title}</span>
                </Link>
                <h1 className="display">
                  <Words text="Where research becomes" />{" "}
                  <em>
                    <Words text="enterprise." start={3} />
                  </em>
                </h1>
                <p className="lead rise" style={{ "--i": 2 } as Vars}>
                  CURAJ Incubation Foundation is the Central University of Rajasthan&apos;s home for innovators: a
                  DST–NIDHI supported incubator and <span className="nw">BIRAC E-YUVA</span> Centre that takes
                  students, researchers and regional founders from first idea to fundable venture.
                </p>
                <div className="btns rise" style={{ "--i": 3 } as Vars}>
                  <Link className="btn btn-gold" href="/apply">
                    Apply for incubation
                  </Link>
                  <Link className="btn btn-ghost" href="/programs">
                    Explore programs
                  </Link>
                </div>
                <ul className="creds rise" style={{ "--i": 4 } as Vars}>
                  <li>DST–NIDHI supported</li>
                  <li>BIRAC E-YUVA Centre</li>
                  <li>NAAC A++ university</li>
                </ul>
              </div>

            </div>
          </div>

          <div className="wrap">
            <div className="stats rise" style={{ "--i": 5 } as Vars}>
              {stats.map((s) => (
                <div key={s.label}>
                  <b>{s.value}</b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec tight">
          <div className="wrap backed">
            <p>Recognised and supported by India&apos;s leading science and innovation bodies</p>
            <SupporterLogos />
          </div>
        </section>

        <section className="sec flush">
          <div className="wrap">
            <span className="eyebrow">About the foundation</span>
            <div className="about-grid">
              <p className="statement">
                CIF@CURAJ turns the research depth of a NAAC A++ central university into ventures, helping students,
                researchers and grassroots innovators move from <em>idea</em> to <em>prototype</em> to{" "}
                <em>fundable venture.</em>
              </p>
              <div className="prose">
                <p>
                  Set up under the guidance of the Hon&rsquo;ble Vice-Chancellor, the foundation has run innovation and
                  entrepreneurship sessions since 2022. Since 2023–24 it has operated as a Section 8 company with a
                  fabrication lab, a biotechnology lab and incubation spaces for budding startups.
                </p>
                <Link className="more" href="/about">
                  Read our story
                </Link>
              </div>
            </div>
            <div className="about-media">
              <Photo
                src="/media/nsse-group.webp"
                alt="Guests and organisers on stage at NSSE-2024, the National Symposium on Startup and Entrepreneurship at CURAJ"
                caption="NSSE-2024 · National Symposium on Startup & Entrepreneurship"
              />
              <div className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <b>{f.value}</b>
                    <span>{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="How we support founders"
              title={
                <>
                  From first idea to <em>fundable venture</em>
                </>
              }
              text="Four stages of support, open to students, faculty, researchers and founders from across the region."
            >
              <Link className="more" href="/programs">
                All programs &amp; services
              </Link>
            </SectionHead>
            <JourneySteps />
          </div>
        </section>

        <section className="sec on-dark band">
          <div className="wrap eyuva-grid">
            <div>
              <div className="prose">
                <span className="eyebrow">New in 2026 &middot; BIRAC E-YUVA Centre</span>
                <h2>
                  CURAJ is now a <em>BIRAC E-YUVA Centre</em>
                </h2>
                <p>
                  Selected by BIRAC, set up by the Department of Biotechnology, Government of India, the centre backs
                  young life-science innovators with paid fellowships, research grants and mentoring, right here on
                  campus.
                </p>
                <div className="btns">
                  <Link className="btn btn-gold" href="/e-yuva">
                    Explore the centre
                  </Link>
                  <Link className="btn btn-outline" href="/careers">
                    Work at the centre
                  </Link>
                </div>
              </div>
              <Photo
                src="/media/eyuva-seminar.webp"
                alt="Seminar on the BIRAC E-YUVA Centre and Global Bio-India Road Show at CURAJ"
                className="wide band-photo"
                caption="BIRAC E-YUVA Centre seminar, CURAJ"
              />
            </div>
            <FellowshipList />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Portfolio"
              title={
                <>
                  Ventures built at <em>CIF@CURAJ</em>
                </>
              }
              text="Founders who grew through the foundation, across biotech, AI, security, wellness, travel and more."
            >
              <Link className="more" href="/startups">
                View the portfolio
              </Link>
            </SectionHead>
            <div className="cells c4">
              {startups.map((s) => (
                <PortfolioCell key={s.name} s={s} />
              ))}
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
              text="Chaired by the Vice-Chancellor and led by faculty from across the university's schools."
            >
              <Link className="more" href="/team">
                Meet the full team
              </Link>
            </SectionHead>
            <Leaders />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Newsroom"
              title={
                <>
                  Latest from <em>CIF@CURAJ</em>
                </>
              }
            >
              <Link className="more" href="/news">
                All news &amp; events
              </Link>
            </SectionHead>
            <div className="newsgrid">
              <Link className="feature" href={`/news#${latest.id}`}>
                <Thumb u={latest} />
                <div className="feature-body">
                  <div className="meta">
                    <span className="tag sm">{latest.category}</span>
                    <time dateTime={latest.date}>{formatDate(latest.date)}</time>
                  </div>
                  <h3>{latest.title}</h3>
                  <p>{latest.summary}</p>
                  <span className="more">Read the update</span>
                </div>
              </Link>
              <ul className="headlines">
                {headlines.map((u) => (
                  <li key={u.id}>
                    <Link href={`/news#${u.id}`}>
                      <div>
                        <div className="meta">
                          <span>{u.category}</span>
                          <span aria-hidden="true">&middot;</span>
                          <time dateTime={u.date}>{formatDate(u.date)}</time>
                        </div>
                        <h3>{u.title}</h3>
                      </div>
                      <Thumb u={u} mini />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Marquee />
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
