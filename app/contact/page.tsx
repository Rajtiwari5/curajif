import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import ContactForm from "@/components/contact-form"
import ContactInfo from "@/components/contact-info"
import LocationMap from "@/components/location-map"
import { ContactExtras } from "@/components/insta-sections"

export const metadata = { title: "Contact" }

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <PageHero
          eyebrow="Contact"
          title="Let's talk about"
          highlight="your idea"
          description="Questions about incubation, fellowships, events or partnerships — our team will get back to you."
          image="/img6.jpg"
          imageAlt="CIF@CURAJ founders and students"
          badges={["contact@curajif.in", "+91 88906 32934"]}
          crumbs={[{ href: "/contact", label: "Contact" }]}
        />
        <div className="grid gap-0 lg:grid-cols-2">
          <ContactForm />
          <ContactInfo />
        </div>
        <ContactExtras />
        <LocationMap />
      </main>
      <Footer />
    </div>
  )
}
