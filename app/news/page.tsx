import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import NewsList from "@/components/news-list"
import { Shell, Checks, Photo, CtaBand } from "@/components/site-ui"
import { updates, formatDate, igLink, postImage } from "@/lib/updates"

export const metadata = { title: "News & Events" }

export default function NewsPage() {
  // Lead with the latest reel that has a saved cover image.
  const featured = updates.find((u) => u.kind === "reel" && u.image) ?? updates[0]

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="News & events"
          title="Latest from"
          highlight="CIF@CURAJ"
          description="Workshops, fellowships, hackathon wins and announcements from the CIF@CURAJ community."
          image="/img11.jpg"
          crumbs={[{ href: "/news", label: "News" }]}
        />

        <section className="sec">
          <div className="wrap split">
            <Photo src={postImage(featured)} alt={featured.title} />
            <div className="prose">
              <span className="eyebrow">Featured &middot; {formatDate(featured.date)}</span>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              {featured.highlights && <Checks items={featured.highlights} />}
              <p>
                <a className="more" href={igLink(featured)} target="_blank" rel="noopener noreferrer">
                  {featured.kind === "reel" ? "Watch on Instagram" : "View on Instagram"}
                </a>
              </p>
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <NewsList />
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
