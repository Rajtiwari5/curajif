// Latest activity from the official Instagram handle @curaj_ifs.
// Update this file whenever a new post/reel goes live — the home page,
// news page, announcement bar and Instagram section all read from it.

export const INSTAGRAM_URL = "https://www.instagram.com/curaj_ifs/"
export const INSTAGRAM_HANDLE = "@curaj_ifs"

export type UpdateCategory = "Opportunity" | "Achievement" | "Event" | "Outreach" | "Announcement"

export interface Update {
  id: string // Instagram shortcode
  kind: "p" | "reel"
  date: string // ISO date
  category: UpdateCategory
  title: string
  summary: string
  highlights?: string[]
  deadline?: string // ISO date, for open calls
  cta?: { label: string; href: string }
}

export const updates: Update[] = [
  {
    id: "DfHG5u7Rzdq",
    kind: "p",
    date: "2026-10-30",
    category: "Opportunity",
    title: "We're hiring for the BIRAC-supported E-YUVA Centre",
    summary:
      "CIF@CURAJ invites applications for temporary positions at the new BIRAC E-YUVA Centre, which drives research, innovation and startup development in life sciences and biotechnology.",
    highlights: [
      "Project Coordinator — ₹75,000/month",
      "Project Assistant — ₹25,000/month",
      "Office Assistant — ₹15,000/month",
    ],
    deadline: "2026-11-15",
    cta: { label: "View advertisement", href: "https://www.curaj.ac.in/acts/recruitment" },
  },
  {
    id: "DfG8KOmjAdc",
    kind: "p",
    date: "2026-10-29",
    category: "Outreach",
    title: "Design Thinking Workshop outreach under the VIBRANT programme",
    summary:
      "Our team visited the Mahatma Gandhi Institute of Governance and Social Sciences to present CURAJ's research facilities and startup ecosystem, and proposed Agri-Technology as the focus for an upcoming Design Thinking Workshop.",
  },
  {
    id: "De4h0ggkxWh",
    kind: "p",
    date: "2026-10-24",
    category: "Achievement",
    title: "Team Decoders wins 2nd Runner-Up at HackerWrath 3.0",
    summary:
      "CURAJ's Team Decoders placed 2nd Runner-Up at HackerWrath 3.0, GNDU Amritsar, after a 24-hour sprint of coding and teamwork. Congratulations to the whole team!",
  },
  {
    id: "Delkv8hE7ji",
    kind: "p",
    date: "2026-10-16",
    category: "Event",
    title: "E-YUVA sensitisation session for student researchers",
    summary:
      "Led by Dr. Akhil Agrawal, the session introduced students to BIRAC's E-YUVA programme and encouraged faculty to mentor research-driven ideas toward fellowship applications.",
  },
  {
    id: "DejcT8nTt_4",
    kind: "p",
    date: "2026-10-15",
    category: "Event",
    title: "Two-day proposal writing workshop at Microcosm'26",
    summary:
      "Participants from across the regional ecosystem learned how to write strong proposals for the BIRAC E-YUVA scheme in a hands-on two-day workshop.",
  },
  {
    id: "DeJci3mk5zu",
    kind: "p",
    date: "2026-10-06",
    category: "Opportunity",
    title: "E-YUVA & Innovation Fellowships at CURAJ",
    summary:
      "Fellowships with BIRAC and DBT for undergraduates, postgraduates and post-doctoral researchers — with monthly stipends and annual research grants.",
    highlights: [
      "UG: ₹7,500 quarterly stipend + up to ₹2.5 L team grant",
      "PG fellows: ₹30,000/month · Post-docs: ₹50,000/month",
      "Research grants of ₹3–5 L per year",
    ],
    deadline: "2026-10-31",
    cta: { label: "Visit BIRAC", href: "https://www.birac.nic.in/" },
  },
  {
    id: "Dd6jVJbTtu5",
    kind: "reel",
    date: "2026-09-30",
    category: "Event",
    title: "Meet CURAJ's Smart India Hackathon 2026 teams",
    summary:
      "Student teams pitched their ideas and solutions as they prepare for SIH 2026, with support from CURAJ Incubation Foundation.",
  },
  {
    id: "Dd6E8V5E-RF",
    kind: "p",
    date: "2026-09-30",
    category: "Announcement",
    title: "At BIRAC's 4th National Call meeting for E-YUVA",
    summary:
      "CIF@CURAJ joined BIRAC's meeting on the 4th National Call for Proposals under the E-YUVA and Innovation Fellowships.",
  },
]

/** Posts shown in the Instagram section (most recent first). */
export const instagramFeed = updates.slice(0, 6)

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function isOpen(u: Update, now = new Date()) {
  return !!u.deadline && new Date(u.deadline + "T23:59:59+05:30") >= now
}

// ---------------------------------------------------------------------------
// Supporting facts referenced in @curaj_ifs posts, used on inner pages.
// ---------------------------------------------------------------------------

export const leadership = [
  {
    name: "Dr. Akhil Agrawal",
    role: "In-charge, CURAJ Incubation Foundation",
    detail: "Head, Department of Microbiology, CURAJ",
    image: "/img21.jpg",
  },
  {
    name: "Mr. Krishan Pal Jadon",
    role: "CEO, CIF@CURAJ",
    detail: "Leads day-to-day incubation operations",
    image: null,
  },
]

export const ecosystemPartners = [
  { name: "BIRAC", full: "Biotechnology Industry Research Assistance Council", note: "Supports our E-YUVA Centre, fellowships and hiring", logo: "/birac.png" },
  { name: "DBT", full: "Department of Biotechnology, Govt. of India", note: "Parent department for BIRAC's E-YUVA scheme", logo: "/MST.png" },
  { name: "DST NIDHI-iTBI", full: "Department of Science & Technology", note: "NIDHI-supported incubation ecosystem", logo: "/Ministry_of_Science_and_Technology_India.svg" },
  { name: "VIBRANT Programme", full: "Regional innovation outreach", note: "Design Thinking Workshops and E-YUVA sensitisation sessions", logo: null },
]

export const milestones = [
  { year: "2022", text: "CIF@CURAJ begins innovation, startup and entrepreneurship sessions across campus." },
  { year: "2023–24", text: "CURAJ Incubation Foundation set up as a Section 8 company to run a full-fledged incubation centre." },
  { year: "2024", text: "Hosted NSSE-2024, the National Symposium on Startup & Entrepreneurship." },
  { year: "Sep 2026", text: "Joined BIRAC's 4th National Call meeting for E-YUVA; supported SIH 2026 student teams." },
  { year: "Oct 2026", text: "Opened E-YUVA & Innovation Fellowships, ran proposal-writing and sensitisation workshops; Team Decoders placed 2nd Runner-Up at HackerWrath 3.0." },
  { year: "Nov 2026", text: "Recruiting the team for the BIRAC-supported E-YUVA Centre." },
]

export const fellowships = [
  {
    name: "E-YUVA Fellowship",
    audience: "Undergraduate students (life sciences)",
    perks: ["₹7,500 quarterly stipend per student", "Up to ₹2.5 lakh annual research grant per team", "Up to 25 fellows per centre", "12-month fellowship"],
  },
  {
    name: "Innovation Fellowship",
    audience: "PG, PhD & post-doctoral researchers",
    perks: ["₹30,000/month for PG fellows", "₹50,000/month for post-doctoral fellows", "Research grant of ₹3–5 lakh per year", "3 fellows at a time · 18 months"],
  },
]
