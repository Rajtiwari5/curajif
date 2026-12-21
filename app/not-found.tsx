import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Shell } from "@/components/site-ui"

export const metadata = { title: "Page not found" }

export default function NotFound() {
  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Error 404"
          title="This page could not be"
          highlight="found"
          description="The address may have changed, or the page may have been removed. Try one of these instead."
        >
          <Link className="btn btn-gold" href="/">
            Back to home
          </Link>
          <Link className="btn btn-ghost" href="/contact">
            Contact us
          </Link>
        </PageHero>
      </Shell>
      <Footer />
    </>
  )
}
