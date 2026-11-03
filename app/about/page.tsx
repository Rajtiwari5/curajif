import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import AboutContent from "@/components/about-content"
import TeamPreview from "@/components/team-preview"
import Stats from "@/components/stats"
import { Credentials, Milestones, UpdatesStrip } from "@/components/insta-sections"

export const metadata = { title: "About Us" }

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="About CIF@CURAJ"
          title="Nurturing innovators at the"
          highlight="Central University of Rajasthan"
          description="A Section 8 incubation foundation helping students, faculty and grassroots innovators turn ideas into prototypes and ventures."
          image="/img13.jpeg"
          imageAlt="Innovation event at the CURAJ auditorium"
          badges={["DST–NIDHI supported", "BIRAC E-YUVA Centre", "Est. 2022"]}
          crumbs={[{ href: "/about", label: "About" }]}
        />
        <Credentials />
        <AboutContent />
        <Milestones />
        <Stats />
        <UpdatesStrip
          eyebrow="Recently at CIF@CURAJ"
          title="What we've been up to"
          categories={["Event", "Outreach", "Achievement"]}
          tone="slate"
        />
        <TeamPreview />
      </main>
      <Footer />
    </div>
  )
}
