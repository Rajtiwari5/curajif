
import { notFound } from "next/navigation"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Users, DollarSign, BookOpen, Rocket, Briefcase, Network, ArrowLeft, CheckCircle2, Calendar, MapPin, Clock, ArrowRight } from "lucide-react"

const programsData = [
  {
    slug: "accelerator",
    icon: Rocket,
    title: "Accelerator Program",
    description: "Intensive 3-month program designed to fast-track your startup with mentorship, funding, and resources.",
    features: ["Weekly mentor sessions", "Seed funding up to $50K", "Demo day presentation", "Workspace access", "Legal & compliance aid", "Cloud credits"],
    longDescription: "Our Accelerator Program is designed for early-stage startups looking to scale rapidly. Over the course of 3 months, you'll receive intensive mentorship, workspace, and access to our extensive network of investors and industry experts. We focus on product-market fit, scalable growth strategies, and fundraising preparation to ensure your venture is ready for the next level.",
    image: "/img14.jpg",
    stats: [
      { label: "Duration", value: "3 Months", icon: Clock },
      { label: "Format", value: "Hybrid", icon: MapPin },
      { label: "Intake", value: "Quarterly", icon: Calendar }
    ]
  },
  {
    slug: "mentorship",
    icon: Users,
    title: "Mentorship Network",
    description: "Connect with industry experts and successful entrepreneurs who provide guidance and support.",
    features: ["1-on-1 mentoring", "Industry expertise", "Network access", "Monthly mixer events", "Goal tracking", "Peer groups"],
    longDescription: "Get matched with experienced mentors who have successfully navigated the startup journey. Our mentorship network provides personalized guidance to help you overcome challenges and make strategic decisions. We carefully pair you with domain experts who understand your industry and can provide actionable advice.",
    image: "/img2.jpg",
    stats: [
      { label: "Duration", value: "Ongoing", icon: Clock },
      { label: "Format", value: "Virtual/In-person", icon: MapPin },
      { label: "Availability", value: "Year-round", icon: Calendar }
    ]
  },
  {
    slug: "funding",
    icon: DollarSign,
    title: "Funding Support",
    description: "Access to various funding opportunities including grants, angel investors, and venture capital.",
    features: ["Grant applications", "Investor introductions", "Pitch preparation", "Financial modeling", "Term sheet review", "Valuation support"],
    longDescription: "We help startups secure the capital they need to grow. From preparing your pitch deck to making introductions to our network of angel investors and VC firms, we support your fundraising efforts every step of the way. Our team assists with financial modeling, pitch coaching, and navigating term sheets.",
    image: "/img1.jpg",
    stats: [
      { label: "Funding Range", value: "₹10L - ₹2Cr", icon: DollarSign },
      { label: "Format", value: "Equity/Grants", icon: BookOpen },
      { label: "Timeline", value: "2-4 Months", icon: Clock }
    ]
  },
  {
    slug: "workshops",
    icon: BookOpen,
    title: "Workshops & Training",
    description: "Regular educational sessions covering essential business skills and industry knowledge.",
    features: ["Business development", "Marketing strategies", "Legal compliance", "Product management", "Design thinking", "Financial literacy"],
    longDescription: "Participate in our regular workshops and training sessions led by industry experts. Learn about crucial topics such as product-market fit, growth marketing, legal compliance, and financial management. These interactive sessions are designed to equip you with practical skills you can apply immediately to your business.",
    image: "/img16.jpg",
    stats: [
      { label: "Frequency", value: "Weekly", icon: Calendar },
      { label: "Format", value: "Interactive", icon: Users },
      { label: "Duration", value: "2-4 Hours", icon: Clock }
    ]
  },
  {
    slug: "co-working",
    icon: Briefcase,
    title: "Co-working Space",
    description: "Modern workspace with all amenities to help your team collaborate and grow.",
    features: ["24/7 access", "Meeting rooms", "High-speed internet", "Event space", "Cafeteria", "Printing services"],
    longDescription: "Work alongside other ambitious founders in our state-of-the-art co-working space. Enjoy 24/7 access, modern meeting rooms, high-speed internet, and a vibrant community atmosphere. Our space is designed to foster serendipitous connections and provide a professional environment for your team to thrive.",
    image: "/img17.jpg",
    stats: [
      { label: "Access", value: "24/7", icon: Clock },
      { label: "Location", value: "Campus", icon: MapPin },
      { label: "Capacity", value: "100+ Seats", icon: Users }
    ]
  },
  {
    slug: "alumni",
    icon: Network,
    title: "Alumni Network",
    description: "Join a thriving community of successful entrepreneurs and continue learning from peers.",
    features: ["Networking events", "Peer support", "Partnership opportunities", "Exclusive resources", "Mentorship roles", "Investor days"],
    longDescription: "Even after you graduate from our programs, you remain part of our community. Connect with our alumni network to share experiences, find partnership opportunities, and continue your growth journey. Our alumni often return as mentors, investors, and partners, creating a powerful ecosystem of ongoing support.",
    image: "/img1.jpg",
    stats: [
      { label: "Members", value: "200+", icon: Users },
      { label: "Events", value: "Quarterly", icon: Calendar },
      { label: "Access", value: "Lifetime", icon: Clock }
    ]
  }
]

export default async function ProgramDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const program = programsData.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const Icon = program.icon;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-16 md:py-24 overflow-hidden">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 bg-blue-200 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
          
          <div className="container px-4 mx-auto max-w-6xl relative z-10">
            <Link href="/programs" className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-8 transition-colors bg-blue-50/80 px-3 py-1.5 rounded-full border border-blue-100">
              <ArrowLeft className="mr-2 h-4 w-4" />
              All Programs
            </Link>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold uppercase tracking-wider mb-2">
                  Program Category
                </div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">{program.title}</h1>
                </div>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  {program.description}
                </p>
                <div className="pt-4 flex gap-4">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-md" asChild>
                    <Link href="/contact">Apply Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </div>
              
              <div className="relative h-[300px] md:h-[400px] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-gray-900/5">
                <Image 
                  src={program.image || "/placeholder.svg"} 
                  alt={program.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Stats Grid */}
        <section className="py-12 border-b border-gray-100 bg-white">
          <div className="container px-4 mx-auto max-w-5xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
              {program.stats.map((stat, idx) => {
                const StatIcon = stat.icon;
                return (
                  <div key={idx} className="flex items-center space-x-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 transition-colors hover:bg-blue-50">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-blue-600">
                      <StatIcon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                      <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Details & Features */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container px-4 max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-16">
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-6 text-gray-900 flex items-center">
                    <div className="w-2 h-8 bg-blue-600 rounded-full mr-4"></div>
                    About the Program
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
                    {program.longDescription}
                  </p>
                </div>
              </div>
              
              <div className="lg:col-span-5">
                <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm sticky top-24">
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">What You'll Get</h3>
                  <div className="space-y-4">
                    {program.features.map((feature, index) => (
                      <div key={index} className="flex items-start group">
                        <div className="mt-1 bg-blue-100 rounded-full p-1 group-hover:bg-blue-600 group-hover:text-white transition-colors text-blue-600 mr-4 flex-shrink-0">
                          <CheckCircle2 className="h-4 w-4" />
                        </div>
                        <span className="font-medium text-gray-700 group-hover:text-gray-900 transition-colors">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600"></div>
          {/* <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>
           */}
          <div className="container px-4 relative z-10 max-w-4xl mx-auto text-center">
            <h3 className="text-3xl md:text-4xl font-extrabold text-white mb-6">Ready to accelerate your journey?</h3>
            <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Don't miss the opportunity to join the {program.title.toLowerCase()} and take your startup to the next level with our expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto font-semibold px-8 py-6 text-lg hover:bg-gray-100 shadow-xl" asChild>
                <Link href="/contact">Apply Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto font-semibold px-8 py-6 text-lg text-white border-white hover:bg-white/10" asChild>
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
