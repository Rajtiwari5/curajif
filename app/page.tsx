import Header from "@/components/header"
import NewsTicker from "@/components/news-ticker-smooth"
import Hero from "@/components/hero"
import TrustBar from "@/components/trust-bar"
import About from "@/components/about"
import Opportunities from "@/components/opportunities"
import Programs from "@/components/programs"
import Startups from "@/components/startups"
import InstagramFeed from "@/components/instagram-feed"
import Forms from "@/components/forms"
import Footer from "@/components/footer"
import { EYuvaSpotlight } from "@/components/insta-sections"
import FeaturedReel from "@/components/featured-reel"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <NewsTicker />
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <EYuvaSpotlight />
        <About />
        <Opportunities />
        <FeaturedReel />
        <Programs />
        <Startups />
        <InstagramFeed />
        <Forms />
      </main>
      <Footer />
    </div>
  )
}
