"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Menu, ArrowRight, Instagram, Rocket, Users, IndianRupee, BookOpen, Info, UserRound, Building2, Briefcase, Handshake, Microscope } from "lucide-react"
import { cn } from "@/lib/utils"
import { INSTAGRAM_URL } from "@/lib/updates"

const aboutLinks = [
  { href: "/about", title: "About Us", desc: "Our story, mission and vision", icon: Info },
  { href: "/team", title: "Our Team", desc: "Mentors, advisors and staff", icon: UserRound },
  { href: "/facilities", title: "Facilities", desc: "Labs, workspace and resources", icon: Building2 },
  { href: "/partners", title: "Partners", desc: "BIRAC, DBT, DST and our ecosystem", icon: Handshake },
  { href: "/careers", title: "Careers", desc: "Openings at the E-YUVA Centre", icon: Briefcase },
]

const programLinks = [
  { href: "/e-yuva", title: "BIRAC E-YUVA Centre", desc: "Fellowships & research grants for young innovators", icon: Microscope },
  { href: "/programs/accelerator", title: "Accelerator", desc: "Intensive support for early-stage startups", icon: Rocket },
  { href: "/programs/mentorship", title: "Mentorship", desc: "Guidance from industry and faculty experts", icon: Users },
  { href: "/programs/funding", title: "Funding Support", desc: "Grants, seed funds and investor access", icon: IndianRupee },
  { href: "/programs/workshops", title: "Workshops", desc: "Design thinking, proposals and skills", icon: BookOpen },
]

const simpleLinks = [
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
]

function MegaItem({ href, title, desc, icon: Icon }: (typeof aboutLinks)[number]) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-navy-50 focus:bg-navy-50 focus:outline-none"
        >
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy-50 text-navy-700">
            <Icon className="h-4 w-4" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-navy-800">{title}</span>
            <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{desc}</span>
          </span>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href))

  const pill = (active: boolean) =>
    cn(
      "inline-flex h-10 items-center rounded-full px-4 text-sm font-medium transition-colors",
      active ? "bg-navy-50 text-navy-800" : "text-slate-600 hover:bg-navy-50 hover:text-navy-800",
    )

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-md transition-shadow supports-[backdrop-filter]:bg-white/75",
        scrolled ? "shadow-[0_6px_24px_-12px_rgba(16,30,69,0.25)]" : "border-transparent",
      )}
    >
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="CURAJ Incubation Foundation — home">
          <img src="/CIF Logo Final.png" alt="" className="h-11 w-auto object-contain" />
          <span className="hidden leading-tight sm:block lg:hidden xl:block">
            <span className="block text-[15px] font-bold text-navy-800">CURAJ Incubation Foundation</span>
            <span className="block text-xs font-medium text-muted-foreground">Central University of Rajasthan</span>
          </span>
        </Link>

        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/" className={pill(isActive("/"))}>
                  Home
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "rounded-full bg-transparent text-slate-600 hover:bg-navy-50 hover:text-navy-800 data-[state=open]:bg-navy-50",
                  aboutLinks.some((l) => isActive(l.href)) && "bg-navy-50 text-navy-800",
                )}
              >
                About
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[560px] grid-cols-[200px_1fr] gap-3 p-4">
                  <Link
                    href="/about"
                    className="flex flex-col justify-end rounded-lg bg-gradient-to-br from-navy-700 to-navy-900 p-5 text-white"
                  >
                    <img src="/ISC logo .png" alt="" className="mb-auto h-12 w-12 rounded-full bg-white object-contain p-1" />
                    <span className="mt-8 text-base font-semibold">Our Mission</span>
                    <span className="mt-1 text-xs leading-snug text-white/75">
                      Building a strong innovation ecosystem at CURAJ and across Rajasthan.
                    </span>
                  </Link>
                  <ul className="space-y-1">
                    {aboutLinks.map((l) => (
                      <MegaItem key={l.href} {...l} />
                    ))}
                  </ul>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "rounded-full bg-transparent text-slate-600 hover:bg-navy-50 hover:text-navy-800 data-[state=open]:bg-navy-50",
                  isActive("/programs") && "bg-navy-50 text-navy-800",
                )}
              >
                Programs
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[600px] grid-cols-2 gap-1 p-4">
                  {programLinks.map((l) => (
                    <MegaItem key={l.href} {...l} />
                  ))}
                  <li className="col-span-2 mt-1 border-t pt-3">
                    <NavigationMenuLink asChild>
                      <Link href="/programs" className="inline-flex items-center px-3 text-sm font-semibold text-navy-700 hover:text-saffron-600">
                        View all programs <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link href="/e-yuva" className={cn(pill(!!isActive("/e-yuva")), "gap-1.5")}>
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron-500" />
                  </span>
                  E-YUVA
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {simpleLinks.map((l) => (
              <NavigationMenuItem key={l.href}>
                <NavigationMenuLink asChild>
                  <Link href={l.href} className={pill(!!isActive(l.href))}>
                    {l.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow us on Instagram"
            className="hidden h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-navy-50 hover:text-navy-800 md:inline-flex"
          >
            <Instagram className="h-[18px] w-[18px]" />
          </a>
          <Button asChild className="hidden rounded-full bg-saffron-500 px-5 font-semibold text-white shadow-sm hover:bg-saffron-600 sm:inline-flex">
            <Link href="/apply">
              Apply now <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto sm:w-[360px]">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <nav className="mt-6 flex flex-col" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
                <Link href="/" className={cn("rounded-lg px-3 py-2.5 text-base font-semibold", isActive("/") ? "bg-navy-50 text-navy-800" : "text-slate-700")}>
                  Home
                </Link>
                <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">About</p>
                {aboutLinks.map((l) => (
                  <Link key={l.href} href={l.href} className={cn("rounded-lg px-3 py-2.5 text-[15px] font-medium", isActive(l.href) ? "bg-navy-50 text-navy-800" : "text-slate-700")}>
                    {l.title}
                  </Link>
                ))}
                <p className="mt-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Programs</p>
                <Link href="/programs" className={cn("rounded-lg px-3 py-2.5 text-[15px] font-medium", pathname === "/programs" ? "bg-navy-50 text-navy-800" : "text-slate-700")}>
                  All programs
                </Link>
                {programLinks.map((l) => (
                  <Link key={l.href} href={l.href} className={cn("rounded-lg px-3 py-2.5 text-[15px] font-medium", isActive(l.href) ? "bg-navy-50 text-navy-800" : "text-slate-700")}>
                    {l.title}
                  </Link>
                ))}
                <div className="my-4 border-t" />
                {simpleLinks.map((l) => (
                  <Link key={l.href} href={l.href} className={cn("rounded-lg px-3 py-2.5 text-base font-semibold", isActive(l.href) ? "bg-navy-50 text-navy-800" : "text-slate-700")}>
                    {l.label}
                  </Link>
                ))}
                <Button asChild className="mt-6 rounded-full bg-saffron-500 font-semibold hover:bg-saffron-600">
                  <Link href="/apply">
                    Apply for incubation <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium text-slate-700">
                  <Instagram className="h-4 w-4" /> Follow @curaj_ifs
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
