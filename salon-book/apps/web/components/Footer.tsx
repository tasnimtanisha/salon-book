import Image from "next/image"
import Link from "next/link"

const footerGroups = [
  {
    heading: "Services",
    links: [
      { label: "Browse all services", href: "/services" },
      { label: "Hair", href: "/services?category=hair" },
      { label: "Skin", href: "/services?category=skin" },
      { label: "Spa", href: "/services?category=spa" },
    ],
  },
  {
    heading: "Account & Booking",
    links: [
      { label: "Client portal", href: "/sign-in" },
      { label: "Stylist portal", href: "/stylist/sign-in" },
      { label: "Booking lookup", href: "/bookings/lookup" },
    ],
  },
  {
    heading: "Support & Legal",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.14)] bg-[#172B4D] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8 lg:py-14">
        <div className="max-w-xs">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md text-lg font-bold tracking-tight text-white outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#172B4D]"
            aria-label="SalonBook home"
          >
            <Image
              src="https://i.ibb.co.com/jkfXPDxD/Gemini-Generated-Image-431dac8c2fcf64df.jpg"
              alt=""
              width={32}
              height={32}
              unoptimized
              className="h-8 w-8 rounded-full border border-white/20 object-cover"
            />
            <span>SalonBook</span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-[#CBD5E1]">
            Thoughtful salon care, booked around your life.
          </p>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.heading} aria-label={group.heading}>
            <h2 className="text-sm font-semibold text-white">{group.heading}</h2>
            <ul className="mt-4 space-y-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-[rgba(255,255,255,0.14)]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs text-[#CBD5E1] sm:text-left">
            © 2026 SalonBook. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
