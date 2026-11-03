import Image from "next/image"

const backers = [
  { name: "Department of Science & Technology", logo: "/Ministry_of_Science_and_Technology_India.svg" },
  { name: "BIRAC — Department of Biotechnology", logo: "/birac.png" },
  { name: "Ministry of Electronics & IT", logo: "/MEIT.png" },
  { name: "Central University of Rajasthan", logo: "/curaj-banner.png" },
]

export default function TrustBar() {
  return (
    <section aria-label="Supported by" className="border-b bg-white py-12">
      <div className="container">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Supported by India&apos;s leading innovation bodies
        </p>
        <ul className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4">
          {backers.map((b) => (
            <li key={b.name} className="flex justify-center">
              <div className="relative h-16 w-44 opacity-80 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image src={b.logo} alt={b.name} title={b.name} fill sizes="160px" className="object-contain" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
