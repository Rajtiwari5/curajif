import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import StartupGrid from "@/components/startup-grid"
import { Shell, SectionHead, Photo, CtaBand } from "@/components/site-ui"
import { updates, formatDate, postImage } from "@/lib/updates"
import { startups } from "@/lib/startups"

export const metadata = {
  title: "Startups",
  description: "Startups incubated at CURAJ Incubation Foundation across biotech, AI, security, wellness and travel.",
}

export default function StartupsPage() {
  const wins = updates.filter((u) => u.category === "Achievement" && u.image).slice(0, 2)

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Our portfolio"
          title="Startups we're"
          highlight="proud of"
          description="Founders who grew through CIF@CURAJ, across biotech, AI, security, wellness, travel and more."
          image="/media/community.webp"
          imageAlt="Young participants holding their certificates at NSSE-2024"
          badges={["52+ startups incubated", "₹7.95 Cr+ funding facilitated"]}
          crumbs={[{ href: "/startups", label: "Startups" }]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Featured companies"
              title={
                <>
                  Incubated at <em>CIF@CURAJ</em>
                </>
              }
              text="Filter by funding stage to see where each venture is today."
            />
            <StartupGrid startups={startups} />
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="In the spotlight"
              title={
                <>
                  Recent startup <em>milestones</em>
                </>
              }
            >
              <Link className="more" href="/news">
                All news
              </Link>
            </SectionHead>
            <div className="g2">
              {wins.map((u) => (
                <Link key={u.id} className="card pad0" href={`/news#${u.id}`}>
                  <Photo src={postImage(u)} alt={u.title} />
                  <div className="body">
                    <div className="meta">
                      <span className="tag sm">{u.category}</span>
                      <time dateTime={u.date}>{formatDate(u.date)}</time>
                    </div>
                    <h3>{u.title}</h3>
                    <p>{u.summary}</p>
                  </div>
                </Link>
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
