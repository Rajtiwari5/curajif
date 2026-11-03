import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import TeamGrid from "@/components/team-grid"
import TeamValues from "@/components/team-values"
import { HiringBanner, Leadership } from "@/components/insta-sections"

export const metadata = { title: "Our Team" }

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="Our team"
          title="The people behind"
          highlight="CIF@CURAJ"
          description="Faculty experts, mentors and staff who guide our founders from first idea to funded venture."
          image="/img17.jpg"
          imageAlt="CIF@CURAJ team and mentors"
          badges={["50+ mentors & staff", "Faculty-led mentoring"]}
          crumbs={[{ href: "/about", label: "About" }, { href: "/team", label: "Team" }]}
        />
        <Leadership />
        <section className="py-16 md:py-20">
          <div className="container">
            <TeamGrid />
          </div>
        </section>
        <TeamValues />
        <HiringBanner />
      </main>
      <Footer />
    </div>
  )
}
