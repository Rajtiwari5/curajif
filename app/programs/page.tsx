import Header from "@/components/header"
import Footer from "@/components/footer"
import ProgramsComponent from "@/components/programs"

export default function ProgramsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="pt-8 pb-12">
        <ProgramsComponent />
      </main>
      <Footer />
    </div>
  )
}
