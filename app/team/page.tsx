import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import TeamDirectory from "@/components/team-directory"
import { Shell, SectionHead, Leaders, CtaBand } from "@/components/site-ui"
import { leadership } from "@/lib/updates"
import { teamMembers } from "@/lib/team"

export const metadata = {
  title: "Our Team",
  description: "Leadership, directors and faculty mentors of CURAJ Incubation Foundation.",
}

/** Card shows the department only; the full bio, expertise and email open in the profile dialog. */
const toPerson = (m: (typeof teamMembers)[number], role: string) => ({
  name: m.name,
  role,
  bio: m.bio,
  image: m.image,
  tags: m.expertise,
  email: m.social?.email,
})

export default function TeamPage() {
  // The Director of the foundation is shown under leadership, so leave them out of the board grid.
  const leaderNames = new Set(leadership.map((l) => l.name))
  const directors = teamMembers.filter((m) => m.role === "Director" && !leaderNames.has(m.name))
  const members = teamMembers.filter((m) => m.role === "Member")

  return (
    <>
      <Header />
      <Shell>
        <PageHero
          eyebrow="Our team"
          title="The people behind"
          highlight="CIF@CURAJ"
          description="Faculty experts, mentors and staff who guide our founders from first idea to funded venture."
          image="/media/delegates.webp"
          imageAlt="CIF@CURAJ team members and guests at the Central University of Rajasthan"
          imageRatio="16 / 9"
          badges={["Faculty-led mentoring", "Chaired by the Vice-Chancellor"]}
          crumbs={[
            { href: "/about", label: "About" },
            { href: "/team", label: "Team" },
          ]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Leadership"
              title={
                <>
                  Incubation <em>leadership</em>
                </>
              }
              text="Chaired by the Vice-Chancellor, with a Director and CEO who run the foundation and the BIRAC E-YUVA Centre."
            />
            <Leaders />
          </div>
        </section>

        <section className="sec sand">
          <div className="wrap">
            <SectionHead
              eyebrow="Board"
              title={
                <>
                  Board of <em>directors</em>
                </>
              }
              text="Select a director to read their profile and areas of expertise."
            />
            <TeamDirectory people={directors.map((m) => toPerson(m, `Director · ${m.department}`))} />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Faculty mentors"
              title={
                <>
                  Members &amp; <em>mentors</em>
                </>
              }
              text="Faculty from across the university's schools who mentor founders in their domains."
            />
            <TeamDirectory people={members.map((m) => toPerson(m, m.department))} />
          </div>
        </section>
      </Shell>
      <CtaBand />
      <Footer />
    </>
  )
}
