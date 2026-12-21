// Latest activity from the official Instagram handle @curaj_ifs.
// Update this file whenever a new post/reel goes live — the home page,
// news page, careers page, E-YUVA page, announcement bar and Instagram
// section all read from it. Facts are taken from post captions AND the
// text on the post images/slides.

export const INSTAGRAM_URL = "https://www.instagram.com/curaj_ifs/"
export const INSTAGRAM_HANDLE = "@curaj_ifs"
export const TAGLINE = "Empowering young innovators · Fostering entrepreneurship · Building a strong innovation ecosystem"

export type UpdateCategory = "Opportunity" | "Achievement" | "Event" | "Outreach" | "Announcement" | "In the news"

/** Visual treatment for the post card — mirrors the post's own artwork. */
export interface Poster {
  kicker: string
  headline: string
  sub?: string
  theme: "navy" | "saffron" | "teal" | "paper" | "violet" | "dark"
}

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
  poster: Poster
  slides?: number
  /** Post image saved in /public/instagram (first slide / reel cover). */
  image?: { w: number; h: number }
  /** File extension of the saved image (default "webp"). */
  ext?: "webp" | "jpg"
}

export const postImage = (u: Pick<Update, "id" | "ext">) => `/instagram/${u.id}.${u.ext ?? "webp"}`

export const updates: Update[] = [
  {
    id: "DgpzLvTE-fG",
    kind: "p",
    date: "2026-12-07",
    category: "Event",
    title: "First meeting of CURAJ's Institution's Innovation Council",
    summary:
      "The 1st meeting of the Institution's Innovation Council (IIC) was held at the Central University of Rajasthan to strengthen innovation, leadership and entrepreneurship on campus, with guidance from Dr. Akhil Agrawal, Director, CURAJ Incubation Foundation.",
    highlights: [
      "Introduction of IIC members and institutional initiatives",
      "Roles of the IIC, ISC and CURAJ Incubation Foundation",
      "Introduction to ITBI and the BIRAC-supported E-YUVA Centre",
      "Aims, objectives and strategic vision of the IIC",
      "Planning initiatives for innovation, creativity and entrepreneurship",
    ],
    poster: {
      kicker: "Institution's Innovation Council",
      headline: "1st IIC meeting at CURAJ",
      sub: "Together, let's innovate, incubate and inspire",
      theme: "navy",
    },
  },
  {
    id: "DgKW00bk0of",
    image: { w: 640, h: 480 },
    ext: "jpg",
    kind: "p",
    date: "2026-11-25",
    category: "Achievement",
    title: "EkoNeko pitched at the Google Startup Buildathon, Gurugram",
    summary:
      "Incubated startup EkoNeko represented CURAJ Incubation Foundation at the Google Startup Buildathon – Regional Showcase in Gurugram, pitching its idea and connecting with innovators from across the region.",
    poster: { kicker: "Startup showcase", headline: "Google Startup Buildathon", sub: "Regional Showcase · Gurugram", theme: "paper" },
  },
  {
    id: "DfrAWGezwKd",
    image: { w: 640, h: 800 },
    ext: "jpg",
    kind: "reel",
    date: "2026-11-12",
    category: "Achievement",
    title: "Avinya Vegan Leather showcased at ESTIC 2026",
    summary:
      "CIF-supported startup Avinya Vegan Leather presented its eco-friendly vegan leather made from wheat and rice straw at the Emerging Science, Technology and Innovation Conclave (ESTIC 2026). Dr. Akhil Agrawal, Director, CURAJ Incubation Foundation, was invited to the conclave.",
    highlights: [
      "Vegan leather from agricultural waste (wheat & rice straw)",
      "Sustainable products and environmental conservation",
    ],
    poster: { kicker: "Reel · ESTIC 2026", headline: "Avinya Vegan Leather", sub: "Leather from agricultural waste", theme: "teal" },
  },
  {
    id: "DfoZUWPRuUp",
    image: { w: 1080, h: 1350 },
    ext: "jpg",
    kind: "p",
    date: "2026-11-11",
    category: "Announcement",
    title: "Prototyping & fabrication lab open to innovators",
    summary:
      "Students, researchers and aspiring entrepreneurs can use CIF's prototyping and fabrication facilities to turn ideas into real-world prototypes.",
    highlights: ["3D Printer", "Laser Engraver", "CNC Router"],
    cta: { label: "See our facilities", href: "/facilities" },
    poster: { kicker: "Did you know?", headline: "Prototyping & fabrication", sub: "3D printer · laser engraver · CNC router", theme: "paper" },
  },
  {
    id: "DfHG5u7Rzdq",
    image: { w: 478, h: 598 },
    kind: "p",
    date: "2026-10-30",
    category: "Opportunity",
    title: "We're hiring for the BIRAC-supported E-YUVA Centre",
    summary:
      "Temporary positions at CURAJ's new BIRAC E-YUVA Centre, driving research, innovation and startup development in life sciences and biotechnology.",
    highlights: [
      "Project Coordinator — ₹75,000/month",
      "Project Assistant — ₹25,000/month",
      "Office Assistant — ₹15,000/month",
    ],
    deadline: "2026-11-15",
    cta: { label: "See roles & apply", href: "/careers" },
    poster: { kicker: "Applications open", headline: "We are hiring", sub: "BIRAC-supported E-YUVA Centre", theme: "teal" },
  },
  {
    id: "DfG8KOmjAdc",
    image: { w: 798, h: 448 },
    kind: "p",
    date: "2026-10-29",
    category: "Outreach",
    title: "Design Thinking Workshop outreach under VIBRANT",
    summary:
      "Our team presented CURAJ's research facilities, incubation, pre-incubation and prototype support at the Mahatma Gandhi Institute of Governance and Social Sciences, and proposed Agri-Technology as the theme for an upcoming Design Thinking Workshop.",
    poster: { kicker: "VIBRANT programme", headline: "Design Thinking Workshop", sub: "Focus area: Agri-Technology", theme: "navy" },
    slides: 4,
  },
  {
    id: "DfFUgEgkxkv",
    image: { w: 462, h: 598 },
    kind: "p",
    date: "2026-10-29",
    category: "Opportunity",
    title: "Official recruitment notice: E-YUVA Centre posts",
    summary:
      "Full advertisement with qualifications, age limits and job descriptions. Online applications opened 26 Oct 2026; interview dates to be announced.",
    deadline: "2026-11-15",
    cta: { label: "Read the full notice", href: "/careers" },
    poster: { kicker: "Recruitment 2026", headline: "Advertisement for temporary posts", sub: "Last date: 15 Nov 2026", theme: "paper" },
    slides: 4,
  },
  {
    id: "De6VWUPTQhj",
    image: { w: 448, h: 598 },
    kind: "p",
    date: "2026-10-25",
    category: "Opportunity",
    title: "Last call: BIRAC E-YUVA 2026 applications",
    summary:
      "3 Innovation Fellow seats for PhD/PG graduates and 5 E-YUVA team slots for life-science undergraduates — applications closed 31 Oct 2026.",
    deadline: "2026-10-31",
    cta: { label: "Fellowship details", href: "/e-yuva" },
    poster: { kicker: "Take your research beyond ideas", headline: "E-YUVA 2026", sub: "Last date: 31 Oct 2026", theme: "paper" },
  },
  {
    id: "De4h0ggkxWh",
    image: { w: 448, h: 598 },
    kind: "p",
    date: "2026-10-24",
    category: "Achievement",
    title: "Team Decoders wins 2nd Runner-Up at HackerWrath 3.0",
    summary:
      "CURAJ's Team Decoders placed 2nd Runner-Up at HackerWrath 3.0 — a 24-hour hackathon at Guru Nanak Dev University, Amritsar.",
    poster: { kicker: "Achievement", headline: "2nd Runner-Up", sub: "HackerWrath 3.0 · GNDU Amritsar", theme: "saffron" },
    slides: 4,
  },
  {
    id: "Delkv8hE7ji",
    image: { w: 798, h: 418 },
    kind: "p",
    date: "2026-10-16",
    category: "Event",
    title: "E-YUVA sensitisation session (online)",
    summary:
      "An online session under the VIBRANT programme, led by Dr. Akhil Agrawal, walked students through E-YUVA eligibility and encouraged faculty to mentor research-driven ideas.",
    poster: { kicker: "Online session · 16 Oct", headline: "E-YUVA sensitisation", sub: "Eligibility · mentoring · applying", theme: "violet" },
  },
  {
    id: "DejcT8nTt_4",
    image: { w: 722, h: 598 },
    kind: "p",
    date: "2026-10-16",
    category: "In the news",
    title: "Microcosm-2026 in the press, with an E-YUVA proposal workshop",
    summary:
      "A two-day festival by the Department of Microbiology (12–13 Oct) featured poster, face-painting and innovation contests, plus a two-day workshop on writing BIRAC E-YUVA proposals for participants from the regional ecosystem. Covered in the Hindi press.",
    poster: { kicker: "In the news", headline: "Microcosm-2026", sub: "Students showcase scientific talent", theme: "dark" },
  },
  {
    id: "DeJci3mk5zu",
    image: { w: 478, h: 598 },
    kind: "p",
    date: "2026-10-06",
    category: "Opportunity",
    title: "E-YUVA & Innovation Fellowships explained",
    summary:
      "Stipends, research grants and durations for undergraduate E-YUVA Fellows and PG / post-doctoral Innovation Fellows.",
    highlights: [
      "UG: ₹7,500 quarterly stipend + up to ₹2.5 L team grant",
      "PG fellows: ₹30,000/month · Post-docs: ₹50,000/month",
      "Research grants of ₹3–5 L per year",
    ],
    deadline: "2026-10-31",
    cta: { label: "Fellowship details", href: "/e-yuva" },
    poster: { kicker: "Undergraduate students", headline: "E-YUVA Fellows", sub: "₹7,500 quarterly stipend", theme: "navy" },
    slides: 3,
  },
  {
    id: "DeBhLEZzcL4",
    image: { w: 448, h: 598 },
    kind: "p",
    date: "2026-10-03",
    category: "Opportunity",
    title: "BIRAC E-YUVA 2026 applications open",
    summary: "Applications opened for 3 Innovation Fellow seats and 5 E-YUVA Fellow team slots at CURAJ.",
    deadline: "2026-10-31",
    cta: { label: "Fellowship details", href: "/e-yuva" },
    poster: { kicker: "Applications open", headline: "BIRAC E-YUVA 2026", sub: "3 seats · 5 team slots", theme: "paper" },
  },
  {
    id: "Dd6jVJbTtu5",
    image: { w: 336, h: 598 },
    kind: "reel",
    date: "2026-09-30",
    category: "Event",
    title: "Meet CURAJ's Smart India Hackathon 2026 teams",
    summary:
      "Student teams introduced their SIH 2026 problem statements and solutions — including a deployable AI-powered search-and-rescue system.",
    poster: { kicker: "Reel", headline: "Smart India Hackathon 2026", sub: "Meet the teams", theme: "dark" },
  },
  {
    id: "Dd6E8V5E-RF",
    image: { w: 598, h: 598 },
    kind: "p",
    date: "2026-09-30",
    category: "Announcement",
    title: "CURAJ selected as a newly established BIRAC E-YUVA Centre",
    summary:
      "A new milestone: CURAJ is now a BIRAC E-YUVA Centre. Our team joined BIRAC's 4th National Call meeting for the E-YUVA and Innovation Fellowships, announced on 1 Oct 2026.",
    cta: { label: "About the centre", href: "/e-yuva" },
    poster: { kicker: "Important announcement", headline: "CURAJ selected as an E-YUVA Centre", sub: "A new milestone for CURAJ", theme: "saffron" },
    slides: 4,
  },
  {
    id: "Dd0oTAvsP7C",
    image: { w: 336, h: 598 },
    kind: "reel",
    date: "2026-09-28",
    category: "Event",
    title: "SIH 2026: team introductions",
    summary: "CIF@CURAJ met the Smart India Hackathon 2026 project teams and recorded their pitches.",
    poster: { kicker: "Reel", headline: "SIH 2026 at CURAJ", sub: "A glimpse of innovation", theme: "violet" },
  },
]

/** Posts shown in the Instagram section (most recent first). */
export const instagramFeed = updates.slice(0, 8)

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export function isOpen(u: { deadline?: string }, now = new Date()) {
  return !!u.deadline && new Date(u.deadline + "T23:59:59+05:30") >= now
}

export const igLink = (u: { kind: string; id: string }) => `https://www.instagram.com/${u.kind}/${u.id}/`

// ---------------------------------------------------------------------------
// Careers — from the official advertisement slides (post DfFUgEgkxkv)
// ---------------------------------------------------------------------------

export const recruitment = {
  title: "Temporary posts at the BIRAC-supported E-YUVA Centre",
  opens: "2026-10-26",
  closes: "2026-11-15",
  closesTime: "11:59 PM",
  interview: "To be announced",
  notice: "https://www.curaj.ac.in/acts/recruitment",
  postId: "DfFUgEgkxkv",
  terms: [
    "Open to eligible Indian nationals",
    "Purely temporary, initially for one year; co-terminus with the project",
    "Apply online via the application forms linked in the official notice",
    "No TA/DA is paid for attending the interview",
  ],
  jobs: [
    {
      role: "Project Coordinator",
      pay: "₹75,000/month (fixed)",
      payNote: "with scope of 5% annual increment",
      age: "Up to 45 years",
      qualification:
        "PhD in Life Sciences, Biotechnology, Microbiology, Agriculture, Pharmacy or allied areas, with at least 3 years of post-PhD experience in teaching, research or industry.",
      desirable: [
        "Experience setting up startups or due diligence",
        "Background in innovation, IP or entrepreneurship",
        "Experience mentoring students and startups",
      ],
      role_summary:
        "Overall coordinator of the E-YUVA Centre — fellow selection, mentoring, workshops, branding and outreach, and helping entrepreneurs with proposals, pitches and fund-raising.",
    },
    {
      role: "Project Assistant",
      pay: "₹25,000/month (fixed)",
      payNote: "with scope of 5% annual increment",
      age: "Up to 35 years",
      qualification:
        "B.Tech / M.Sc / M.Tech in Life Sciences, Biotechnology, Microbiology or Environmental Science, or M.Pharm.",
      desirable: [
        "One year of experience in innovation, IP or entrepreneurship",
        "Hands-on lab experience (analytical instruments, BSL-2)",
        "Good scientific writing and communication skills",
      ],
      role_summary:
        "Scientific and administrative support — lab maintenance, monitoring fellows, organising seminars and workshops, and proposal writing.",
    },
    {
      role: "Office Assistant",
      pay: "₹15,000/month (fixed)",
      payNote: "contractual",
      age: "Up to 35 years",
      qualification:
        "Graduate degree (preferably in Life Sciences) with at least 55% marks, plus proficiency in English and computer applications (MS Office).",
      desirable: [
        "At least 1 year of relevant experience",
        "Office and documentation experience",
        "Knowledge of biotech / microbiology lab instruments",
      ],
      role_summary:
        "Office and lab support — records, documentation, seminar and workshop logistics, and outreach for the centre.",
    },
  ],
}

// ---------------------------------------------------------------------------
// E-YUVA — from posts De6VWUPTQhj, DeJci3mk5zu, DeBhLEZzcL4, Dd6E8V5E-RF
// ---------------------------------------------------------------------------

export const eyuva = {
  contact: {
    name: "Dr. Akhil Agrawal",
    title: "Director / Head, BIRAC E-YUVA Centre, CURAJ",
    email: "akhilagrawal@curaj.ac.in",
  },
  call2026: { opened: "2026-10-01", closes: "2026-10-31", applyAt: "https://www.birac.nic.in/" },
  timeline: [
    { date: "2026-09-30", label: "CURAJ selected as a BIRAC E-YUVA Centre; BIRAC's 4th National Call meeting" },
    { date: "2026-10-01", label: "2026 call announced" },
    { date: "2026-10-12", label: "Proposal-writing workshop at Microcosm-2026" },
    { date: "2026-10-16", label: "Online E-YUVA sensitisation session" },
    { date: "2026-10-31", label: "Last date to apply (2026 call)" },
    { date: "2026-11-15", label: "Last date for E-YUVA Centre staff applications" },
  ],
}

export const fellowships = [
  {
    name: "E-YUVA Fellowship",
    audience: "Undergraduate students in Life Sciences",
    seats: "5 team slots (2026 call)",
    figures: [
      { value: "₹7,500", label: "Quarterly stipend per student" },
      { value: "₹2.5 L", label: "Annual research grant per team" },
      { value: "12", label: "Months of fellowship" },
    ],
    eligibility: "Undergraduate students in Life Sciences, applying as a team of 3–5 with a mentor. 1st and 2nd-year students are encouraged to apply.",
    perks: [
      "₹7,500 quarterly stipend per student (₹2,500/month equivalent)",
      "Up to ₹2.5 lakh annual research grant per team",
      "Up to 25 fellows per centre (up to 5 teams × 5 students)",
      "12-month fellowship",
    ],
  },
  {
    name: "Innovation Fellowship",
    audience: "PG, PhD & post-doctoral researchers",
    seats: "3 seats (2026 call)",
    figures: [
      { value: "₹50,000", label: "Monthly fellowship, PhD / post-doc" },
      { value: "₹3–5 L", label: "Research grant per year" },
      { value: "18", label: "Months of fellowship" },
    ],
    eligibility: "Completed a Master's in life sciences (apply within 3 years of completion) or a PhD (within 2 years). Women are exempt from these time limits. Fellows work full-time at the centre; current PG/PhD students are not eligible.",
    perks: [
      "₹50,000/month for PhD / post-doctoral fellows",
      "₹30,000/month for PG fellows",
      "Research grant of ₹3–5 lakh per year",
      "18-month fellowship · 3 fellows at a time",
    ],
  },
]

// ---------------------------------------------------------------------------
// Other supporting facts referenced in @curaj_ifs posts
// ---------------------------------------------------------------------------

export const leadership = [
  {
    name: "Dr. Akhil Agrawal",
    role: "Director, CURAJ Incubation Foundation · Director, BIRAC E-YUVA Centre",
    detail: "Head, Department of Microbiology, CURAJ",
    email: "akhilagrawal@curaj.ac.in",
    image: "/img21.jpg",
  },
  {
    name: "Mr. Krishan Pal Jadon",
    role: "CEO, CIF@CURAJ",
    detail: "Leads day-to-day incubation operations",
    email: null,
    image: null,
  },
]

export const ecosystemPartners = [
  { name: "BIRAC", full: "Biotechnology Industry Research Assistance Council", note: "Selected CURAJ as an E-YUVA Centre; funds fellowships and centre staff", logo: "/birac.png" },
  { name: "DBT", full: "Department of Biotechnology, Govt. of India", note: "Parent department for BIRAC's E-YUVA scheme", logo: "/MST.png" },
  { name: "DST NIDHI-iTBI", full: "Department of Science & Technology", note: "NIDHI-supported incubation ecosystem", logo: "/Ministry_of_Science_and_Technology_India.svg" },
  { name: "VIBRANT Programme", full: "Regional innovation outreach", note: "Design Thinking Workshops and E-YUVA sensitisation sessions", logo: null },
]

export const milestones = [
  { year: "2022", text: "CIF@CURAJ begins innovation, startup and entrepreneurship sessions across campus." },
  { year: "2023–24", text: "CURAJ Incubation Foundation set up as a Section 8 company to run a full-fledged incubation centre." },
  { year: "2024", text: "Hosted NSSE-2024, the National Symposium on Startup & Entrepreneurship." },
  { year: "Sep 2026", text: "CURAJ selected as a newly established BIRAC E-YUVA Centre; SIH 2026 student teams supported." },
  { year: "Oct 2026", text: "First E-YUVA call opened; proposal-writing workshop at Microcosm-2026 and an online sensitisation session; Team Decoders placed 2nd Runner-Up at HackerWrath 3.0." },
  { year: "Nov 2026", text: "Recruited for the E-YUVA Centre; opened the prototyping & fabrication lab (3D printer, laser engraver, CNC router); Avinya Vegan Leather at ESTIC 2026; EkoNeko at the Google Startup Buildathon." },
  { year: "Dec 2026", text: "First meeting of CURAJ's Institution's Innovation Council (IIC), bringing together the IIC, ISC, ITBI and the E-YUVA Centre." },
]
