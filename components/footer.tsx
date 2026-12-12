import Link from "next/link"
import { INSTAGRAM_URL } from "@/lib/updates"

const explore = [
  { href: "/about", label: "About us" },
  { href: "/team", label: "Our team" },
  { href: "/facilities", label: "Facilities" },
  { href: "/programs", label: "Programs" },
  { href: "/e-yuva", label: "BIRAC E-YUVA Centre" },
  { href: "/startups", label: "Startups" },
  { href: "/partners", label: "Partners" },
  { href: "/news", label: "News & events" },
]

const getStarted = [
  { href: "/apply", label: "Apply for incubation" },
  { href: "/submit-idea", label: "Submit your idea" },
  { href: "/registration", label: "Event registration" },
  { href: "/stage-status", label: "Stage & status form" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact us" },
]

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-g">
          <div>
            <Link className="brand" href="/">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/CIF Logo Final.png" alt="" width={44} height={44} />
              <div>
                <b>CURAJ Incubation Foundation</b>
                <span>Central University of Rajasthan</span>
              </div>
            </Link>
            <p>
              A DST–NIDHI supported incubator and BIRAC E-YUVA Centre, empowering young innovators and building a
              strong innovation ecosystem.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Get started</h4>
            <ul>
              {getStarted.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Reach us</h4>
            <ul>
              <li>
                <a href="mailto:contact@curajif.in">contact@curajif.in</a>
              </li>
              <li>
                <a href="tel:+918890632934">+91 88906 32934</a>
              </li>
              <li>
                CURAJ Incubation Foundation, SP4 Building, NH-8, Bandarsindri, Tehsil Kishangarh, Ajmer, Rajasthan
                305817
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  Instagram &#8599;
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-b">
          <span>&copy; {new Date().getFullYear()} CURAJ Incubation Foundation. All rights reserved.</span>
          <a href="https://www.curaj.ac.in/" target="_blank" rel="noopener noreferrer">
            Central University of Rajasthan &#8599;
          </a>
        </div>
      </div>
    </footer>
  )
}
