import Header from "@/components/header"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import TeamDirectory from "@/components/team-directory"
import { Shell, SectionHead, PersonCard, CtaBand } from "@/components/site-ui"
import { leadership } from "@/lib/updates"
import { teamMembers } from "@/lib/team"

export const metadata = { title: "Our Team" }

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
  const chairman = teamMembers.filter((m) => m.role === "Chairman")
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
          image="/img17.jpg"
          badges={["Faculty-led mentoring", "50+ mentors & staff"]}
          crumbs={[
            { href: "/about", label: "About" },
            { href: "/team", label: "Team" },
          ]}
        />

        <section className="sec">
          <div className="wrap">
            <SectionHead eyebrow="Leadership" title="Incubation leadership" />
            <div className="g3">
              {chairman.map((m) => (
                <PersonCard key={m.name} name={m.name} role={m.role} bio={m.bio} image={m.image} />
              ))}
              {leadership.map((l) => (
                <PersonCard key={l.name} name={l.name} role={l.role} bio={l.detail} image={l.image} />
              ))}
            </div>
          </div>
        </section>

        <section className="sec alt">
          <div className="wrap">
            <SectionHead eyebrow="Board" title="Directors" />
            <TeamDirectory people={directors.map((m) => toPerson(m, `Director · ${m.department}`))} />
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <SectionHead
              eyebrow="Faculty mentors"
              title="Members"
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
