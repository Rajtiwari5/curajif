import type { Metadata, Viewport } from "next"
import "./globals.css"
import "./site.css"
import ScrollFx from "@/components/scroll-fx"

export const metadata: Metadata = {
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
    images: ["/admin-building.jpg"],
    type: "website",
    locale: "en_IN",
  },
}

export const viewport: Viewport = {
  themeColor: "#0B2545",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap"
        />
      </head>
      <body className="bg-background text-foreground">
        {children}
        <ScrollFx />
      </body>
    </html>
  )
}
