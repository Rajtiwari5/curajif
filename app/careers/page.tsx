import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Checks, Photo, CtaBand } from "@/components/site-ui"
import { recruitment, formatDate, isOpen, igLink } from "@/lib/updates"

export const metadata = {
  title: "Careers",
  description: "Openings at the BIRAC-supported E-YUVA Centre, CURAJ Incubation Foundation, Central University of Rajasthan.",
}

export default function CareersPage() {
  const open = isOpen({ deadline: recruitment.closes })
  const dates = [
    ["Applications opened", formatDate(recruitment.opens)],
    ["Last date to apply", `${formatDate(recruitment.closes)}, ${recruitment.closesTime}`],
    ["Interview", recruitment.interview],
  ]

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Careers"
          title="Help build the"
          highlight="BIRAC E-YUVA Centre"
          description="The founding team of CURAJ's new E-YUVA Centre supports research, innovation and startups in life sciences and biotechnology."
          image="/media/office.webp"
          imageAlt="The CIF@CURAJ office on campus"
          badges={[open ? `Apply by ${formatDate(recruitment.closes)}` : "Applications closed", `${recruitment.jobs.length} positions`]}
          crumbs={[
            { href: "/about", label: "About" },
            { href: "/careers", label: "Careers" },
          ]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow={open ? "Open positions" : "2026 recruitment"}
              title={recruitment.title}
              text={open ? undefined : "Applications for these posts have closed. New openings will be announced here."}
            >
              <a className="btn btn-primary" href={recruitment.notice} target="_blank" rel="noopener noreferrer">
                {open ? "Official notice & apply" : "Official notice"}
              </a>
            </SectionHead>
            <dl className="cells c3 dates">
              {dates.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="cells c3 jobs">
              {recruitment.jobs.map((j) => (
                <article key={j.role} className="card">
                  <span className={`tag sm ${open ? "green" : ""}`}>{open ? "Hiring" : "Closed"}</span>
                  <h3>{j.role}</h3>
                  <p>{j.role_summary}</p>
                  <p className="pay">
                    <b>{j.pay}</b>
                    <span>{j.payNote}</span>
                  </p>
                  <p>
                    <strong>Essential.</strong> {j.qualification}
                  </p>
                  <p>
                    <strong>Age limit.</strong> {j.age} on the last date of application
                  </p>
                  <p>
                    <strong>Desirable</strong>
                  </p>
                  <Checks items={j.desirable} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap split">
            <div className="prose">
              <span className="eyebrow">General terms</span>
              <h2>
                Before you <em>apply</em>
              </h2>
              <Checks items={recruitment.terms} />
              <p>
                This page summarises the advertisement. The official notice on curaj.ac.in is the final reference for
                eligibility, relaxations and selection.
              </p>
              <a className="more" href={igLink({ kind: "p", id: recruitment.postId })} target="_blank" rel="noopener noreferrer">
                See the full advertisement on Instagram
              </a>
            </div>
            <Photo src="/instagram/DfHG5u7Rzdq.webp" alt="CIF@CURAJ recruitment poster for the E-YUVA Centre" className="tall narrow" />
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
