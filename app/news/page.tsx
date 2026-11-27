import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import NewsGrid from "@/components/news-grid"
import Opportunities from "@/components/opportunities"
import InstagramFeed from "@/components/instagram-feed"
import FeaturedReel from "@/components/featured-reel"

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="News & events"
          title="Latest from"
          highlight="CIF@CURAJ"
          description="Workshops, fellowships, hackathon wins and announcements — updated from our Instagram."
          image="/img11.jpg"
          imageAlt="CURAJ auditorium during an innovation event"
          crumbs={[{ href: "/news", label: "News" }]}
        />
        <FeaturedReel />
        <NewsGrid />
        <Opportunities />
        <InstagramFeed />
      </main>
      <Footer />
    </div>
  )
}
