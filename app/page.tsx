import Link from "next/link"
import { Lightbulb, Wrench, Users, IndianRupee } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Shell, SectionHead, Ico, Photo, StartupCard, SupporterLogos, CtaBand } from "@/components/site-ui"
import { updates, formatDate, postImage } from "@/lib/updates"
import { startups } from "@/lib/startups"

const stats = [
  { value: "52+", label: "Startups incubated" },
  { value: "₹7.95 Cr+", label: "Funding facilitated" },
  { value: "300+", label: "Ideas developed" },
  { value: "83%", label: "Success rate" },
]

const support = [
  { icon: Lightbulb, title: "Pre-incubation", text: "Validate ideas through design thinking, mentoring and proposal support." },
  { icon: Wrench, title: "Prototype development", text: "Build and test in the university's labs and research facilities." },
  { icon: Users, title: "Mentoring network", text: "Faculty from 36 departments, industry experts and founders at every stage." },
  { icon: IndianRupee, title: "Incubation & funding", text: "Grants, fellowships and investor access through DST, BIRAC and partners." },
]

export default function Home() {
  return (
    <>
      <Header />
      <Shell>
        <section className="hero">
          <div className="hero-bg" aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/admin-building.jpg" alt="" />
          </div>
          <div className="wrap">
            <div className="hero-in">
              <span className="eyebrow">DST–NIDHI supported incubator &middot; BIRAC E-YUVA Centre</span>
              <h1>Where bold ideas from Rajasthan become thriving startups</h1>
              <p>
                CURAJ Incubation Foundation at the Central University of Rajasthan backs students, researchers and
                regional founders with incubation, mentoring, funding access and prototyping support.
              </p>
              <div className="btns">
                <Link className="btn btn-primary" href="/apply">
                  Apply for incubation
                </Link>
                <Link className="btn btn-ghost" href="/submit-idea">
                  Submit your idea
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap">
          <div className="stats lift">
            {stats.map((s) => (
              <div key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="sec tight" style={{ paddingTop: 48 }}>
          <div className="wrap">
            <div className="notice">
              <div>
                <span className="eyebrow">Announcement</span>
                <h2>CURAJ is now a BIRAC E-YUVA Centre</h2>
                <p>
                  Funded fellowships, research grants and mentoring for young life-science innovators — right here on
                  campus.
                </p>
              </div>
              <Link className="btn btn-navy" href="/e-yuva">
                Explore the centre
              </Link>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 32 }}>
          <div className="wrap">
            <SectionHead eyebrow="What we do" title="Support from first idea to fundable venture">
              <Link className="more" href="/programs">
                All programs &amp; services
              </Link>
            </SectionHead>
            <div className="g4">
              {support.map((s, i) => (
                <article key={s.title} className="card">
                  <Ico icon={s.icon} />
                  <span className="num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap split">
            <Photo src="/image copy 5.png" alt="School of Life Sciences building, Central University of Rajasthan" />
            <div className="prose">
              <span className="eyebrow">About CIF@CURAJ</span>
              <h2>Building Rajasthan&apos;s innovation ecosystem, from campus to market</h2>
              <p>
                The Central University of Rajasthan is a NAAC A++ accredited, UGC Category-I university on a 518-acre
                campus at Kishangarh, Ajmer, with 12 schools and 36 academic departments.
              </p>
              <p>
                CURAJ Incubation Foundation turns that research depth into ventures, helping innovators move from
                research idea to working prototype to fundable venture.
              </p>
              <p>
                <Link className="more" href="/about">
                  Read our story
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead eyebrow="Portfolio" title="Startups we're proud of">
              <Link className="more" href="/startups">
                View portfolio
              </Link>
            </SectionHead>
            <div className="g3">
              {startups.slice(0, 3).map((s) => (
                <StartupCard key={s.name} s={s} />
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow="News & events" title="Latest from CIF@CURAJ">
              <Link className="more" href="/news">
                All news
              </Link>
            </SectionHead>
            <div className="g3">
              {updates.slice(0, 3).map((u) => (
                <Link key={u.id} className="card pad0" href="/news">
                  <Photo src={postImage(u)} alt={u.title} />
                  <div className="body">
                    <div className="meta">
                      <span className="tag">{u.category}</span>
                      <span>{formatDate(u.date)}</span>
                    </div>
                    <h3>{u.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead eyebrow="Supported by" title="India's leading innovation bodies">
              <Link className="more" href="/partners">
                Our partners
              </Link>
            </SectionHead>
            <SupporterLogos />
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
