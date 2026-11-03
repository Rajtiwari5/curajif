import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import PartnersGrid from "@/components/partners-grid"
import PartnershipBenefits from "@/components/partnership-benefits"
import BecomePartner from "@/components/become-partner"
import { EcosystemPartners } from "@/components/insta-sections"

export const metadata = { title: "Partners" }

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="Partners"
          title="Backed by India's"
          highlight="innovation ecosystem"
          description="Government bodies, academic institutions and industry partners who make our fellowships, centre and programs possible."
          image="/img3.jpg"
          imageAlt="Partners and guests at a CURAJ innovation event"
          badges={["BIRAC", "DBT", "DST NIDHI-iTBI", "VIBRANT"]}
          crumbs={[{ href: "/partners", label: "Partners" }]}
        />
        <EcosystemPartners />
        <PartnersGrid />
        <PartnershipBenefits />
        <BecomePartner />
      </main>
      <Footer />
    </div>
  )
}
