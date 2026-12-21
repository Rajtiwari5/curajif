import type { Metadata, Viewport } from "next"
import { Fraunces, Inter } from "next/font/google"
import "./globals.css"
import "./site.css"
import ScrollFx from "@/components/scroll-fx"

// Self-hosted by Next. latin-ext carries the rupee sign (U+20B9).
const display = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-fraunces",
  display: "swap",
})
const text = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL("https://curajif.in"),
  title: {
    default: "CURAJ Incubation Foundation | Central University of Rajasthan",
    template: "%s | CURAJ Incubation Foundation",
  },
  description:
    "CURAJ Incubation Foundation (CIF@CURAJ) — a DST-NIDHI supported incubator and BIRAC E-YUVA Centre at the Central University of Rajasthan, turning student and regional ideas into startups through incubation, mentoring, funding and prototyping support.",
  keywords: [
    "CURAJ",
    "CURAJ Incubation Foundation",
    "CIF CURAJ",
    "startup incubator Rajasthan",
    "BIRAC E-YUVA",
    "DST NIDHI",
    "Ajmer incubation centre",
  ],
  icons: { icon: "/CURAJ Logo.png" },
  openGraph: {
    title: "CURAJ Incubation Foundation",
    description: "Innovation | Incubation | Entrepreneurship at the Central University of Rajasthan.",
    images: ["/image.jpg"],
    type: "website",
    locale: "en_IN",
  },
}

export const viewport: Viewport = {
  themeColor: "#0b1e38",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-IN" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <ScrollFx />
      </body>
    </html>
  )
}
