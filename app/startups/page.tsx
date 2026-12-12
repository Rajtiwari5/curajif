import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell, SectionHead, Photo, StartupCard, CtaBand } from "@/components/site-ui"
import { updates, formatDate, postImage } from "@/lib/updates"
import { startups } from "@/lib/startups"

export const metadata = { title: "Startups" }

export default function StartupsPage() {
  const milestones = updates.filter((u) => u.category === "Achievement" && u.image).slice(0, 2)

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Our portfolio"
          title="Startups we're proud of"
          description="Founders who grew through CIF@CURAJ — across biotech, AI, security, wellness, travel and more."
          image="/img6.jpg"
          badges={["52+ startups incubated", "83% success rate", "₹7.95 Cr+ funding facilitated"]}
          crumbs={[{ href: "/startups", label: "Startups" }]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead eyebrow="Featured companies" title="Incubated at CIF@CURAJ">
              <Link className="btn btn-primary" href="/apply">
                Apply for incubation
              </Link>
            </SectionHead>
            <div className="g3">
              {startups.map((s) => (
                <StartupCard key={s.name} s={s} />
              ))}
            </div>
          </div>
        </section>

        {milestones.length > 0 && (
          <section className="sec alt">
            <div className="wrap">
              <SectionHead eyebrow="In the spotlight" title="Recent startup milestones">
                <Link className="more" href="/news">
                  All news
                </Link>
              </SectionHead>
              <div className="g2">
                {milestones.map((u) => (
                  <Link key={u.id} className="card pad0" href="/news">
                    <Photo src={postImage(u)} alt={u.title} />
                    <div className="body">
                      <div className="meta">
                        <span className="tag">{u.category}</span>
                        <span>{formatDate(u.date)}</span>
                      </div>
                      <h3>{u.title}</h3>
                      <p>{u.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
