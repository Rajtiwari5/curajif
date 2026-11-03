import Header from "@/components/header"
import Footer from "@/components/footer"
import NewsHero from "@/components/news-hero"
import NewsGrid from "@/components/news-grid"
import Opportunities from "@/components/opportunities"
import InstagramFeed from "@/components/instagram-feed"

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <NewsHero />
        <NewsGrid />
        <Opportunities />
        <InstagramFeed />
      </main>
      <Footer />
    </div>
  )
}
