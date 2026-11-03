import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import FacilitiesOverview from "@/components/facilities-overview"
import FacilitiesGrid from "@/components/facilities-grid"
import FacilitiesAmenities from "@/components/facilities-amenities"
import FacilitiesTour from "@/components/facilities-tour"
import { EYuvaCentre } from "@/components/insta-sections"

export const metadata = { title: "Facilities" }

export default function FacilitiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="Facilities"
          title="Labs, workspace and support to"
          highlight="build what's next"
          description="Prototype development, biotech research space and incubation desks on the CURAJ campus at Kishangarh, Ajmer."
          image="/admin-building.jpg"
          imageAlt="Central University of Rajasthan campus"
          badges={["Prototype development", "Biotechnology lab", "Incubation spaces"]}
          crumbs={[{ href: "/about", label: "About" }, { href: "/facilities", label: "Facilities" }]}
        />
        <EYuvaCentre />
        <FacilitiesOverview />
        <FacilitiesGrid />
        <FacilitiesAmenities />
        <FacilitiesTour />
      </main>
      <Footer />
    </div>
  )
}
