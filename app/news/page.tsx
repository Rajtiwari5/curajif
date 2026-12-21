import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import NewsList from "@/components/news-list"
import FilmReel from "@/components/film-reel"
import { Shell, Checks, CtaBand } from "@/components/site-ui"
import { updates, formatDate, igLink, postImage, INSTAGRAM_URL } from "@/lib/updates"

export const metadata = {
  title: "News & Events",
  description: "Workshops, fellowships, hackathon wins and announcements from CURAJ Incubation Foundation.",
}

export default function NewsPage() {
  // The reel saved in /public/videos.
  const film = updates.find((u) => u.id === "DfrAWGezwKd")

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="News & events"
          title="Latest from"
          highlight="CIF@CURAJ"
          description="Workshops, fellowships, hackathon wins and announcements from the CIF@CURAJ community."
          image="/media/nsse-stage.webp"
          imageAlt="Guests on stage at NSSE-2024 at the Central University of Rajasthan"
          crumbs={[{ href: "/news", label: "News" }]}
        >
          <a className="btn btn-ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Follow on Instagram
          </a>
        </PageHero>

        <section className="sec">
          <div className="wrap">
            <NewsList />
          </div>
        </section>

        {film && (
          <section className="sec on-dark band">
            <div className="wrap film">
              <FilmReel src="/videos/estic-2026-avinya.mp4" poster={postImage(film)} label={film.title} />
              <div className="prose">
                <span className="eyebrow">On film &middot; {formatDate(film.date)}</span>
                <h2>{film.title}</h2>
                <p>{film.summary}</p>
                {film.highlights && <Checks items={film.highlights} />}
                <a className="more" href={igLink(film)} target="_blank" rel="noopener noreferrer">
                  Watch on Instagram
                </a>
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
