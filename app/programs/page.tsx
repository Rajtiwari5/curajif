import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import ProgramsComponent from "@/components/programs"
import { Fellowships, UpdatesStrip } from "@/components/insta-sections"

export const metadata = { title: "Programs" }

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="Programs"
          title="Every stage of the journey,"
          highlight="supported"
          description="Incubation tracks, mentorship, funding support, fellowships and hands-on workshops — from first idea to funded startup."
          image="/img15.jpeg"
          imageAlt="Workshop session at CURAJ"
          badges={["Accelerator", "E-YUVA fellowships", "Design Thinking Workshops", "Hackathons"]}
          crumbs={[{ href: "/programs", label: "Programs" }]}
        />
        <ProgramsComponent />
        <Fellowships />
        <UpdatesStrip
          eyebrow="Workshops & competitions"
          title="Recent sessions and wins"
          description="Proposal-writing workshops, E-YUVA sessions and hackathon results from our community."
          categories={["Event", "Achievement"]}
        />
      </main>
      <Footer />
    </div>
  )
}
