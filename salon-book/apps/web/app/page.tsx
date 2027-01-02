import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  Clock3,
  Scissors,
  ShieldCheck,
  Star,
} from "lucide-react"

import HeroBanner from "@/components/HeroBanner"
import {
  salonServices,
  salonServicesById,
  serviceCategories,
  type SalonService,
  type ServiceCategory,
} from "@/lib/services-data"

const categoryDetails: Record<
  ServiceCategory,
  { subtitle: string; Icon: typeof Scissors }
> = {
  "Haircuts & Styling": {
    subtitle: "Cuts, layers, and considered finishes.",
    Icon: Scissors,
  },
  "Color & Treatments": {
    subtitle: "Color work with a thoughtful touch.",
    Icon: Star,
  },
  "Skincare & Facials": {
    subtitle: "Restorative care for your skin.",
    Icon: Check,
  },
  "Grooming & Spa": {
    subtitle: "A little space to reset and restore.",
    Icon: Clock3,
  },
}

const categoryStats = Object.fromEntries(
  serviceCategories.map((category) => {
    const services = salonServices.filter((service) => service.category === category)
    const averageRating = services.reduce((total, service) => total + service.rating, 0) / services.length
    return [category, { count: services.length, rating: averageRating.toFixed(1) }]
  }),
) as Record<ServiceCategory, { count: number; rating: string }>

const solidNavyButtonClass =
  "inline-flex items-center gap-1.5 rounded-full bg-[#1B365D] px-4 py-2 text-sm font-medium text-[#FAF8F5] transition-colors hover:bg-[#172B4D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE7E2]"

const mostBookedServices = [
  salonServicesById["signature-cut-finish"],
  salonServicesById["dimensional-balayage"],
  salonServicesById["calm-clear-facial"],
].filter((service): service is SalonService => service !== undefined)

const studioHighlights = [
  {
    service: salonServicesById["gloss-tone-refresh"],
    specialty: "Glosses, tone, and dimensional color.",
  },
  {
    service: salonServicesById["dimensional-balayage"],
    specialty: "Hand-painted color with a personal finish.",
  },
  {
    service: salonServicesById["calm-clear-facial"],
    specialty: "Gentle facials and skin-first care.",
  },
].filter(
  (highlight): highlight is { service: SalonService; specialty: string } =>
    highlight.service !== undefined,
)

const howItWorksSteps = [
  {
    number: "01",
    title: "Choose a service",
    description: "Explore clear details and find the care that feels right.",
    Icon: Scissors,
  },
  {
    number: "02",
    title: "Pick a time & stylist",
    description: "Choose an available slot that fits your day.",
    Icon: Clock3,
  },
  {
    number: "03",
    title: "Confirm your visit",
    description: "Review the details, then arrive ready to unwind.",
    Icon: Check,
  },
]

const quickFaqs = [
  {
    question: "How do I find the right service?",
    answer: "Browse by category and review each service’s description, duration, and price before choosing.",
  },
  {
    question: "Can I reschedule an appointment?",
    answer: "Yes. Each salon’s rescheduling and cancellation notice rules are shown with the appointment details.",
  },
  {
    question: "Are the listed times available?",
    answer: "Available slots are checked during booking to help avoid overlapping appointments.",
  },
  {
    question: "How do independent stylists join?",
    answer: "Salon owners and stylists can share their service details with SalonBook for review.",
  },
]

export default function Page() {
  const averageRating = (
    Object.values(salonServicesById).reduce((total, service) => total + service.rating, 0) /
    Object.keys(salonServicesById).length
  ).toFixed(1)

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#EAE7E2] text-[#141C2B]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <HeroBanner />

        <section className="mt-14 sm:mt-16" aria-labelledby="categories-heading">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
                FIND YOUR KIND OF CARE
              </p>
              <h2 id="categories-heading" className="mt-2 font-serif text-3xl text-[#141C2B] sm:text-4xl">
                Browse by category
              </h2>
            </div>
            <Link href="/services" className={solidNavyButtonClass}>
              All services <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((category) => {
              const { subtitle, Icon } = categoryDetails[category]
              const { count, rating } = categoryStats[category]
              return (
                <Link
                  key={category}
                  href={{ pathname: "/services", query: { category } }}
                  className="group flex h-full flex-col rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-5 transition-colors hover:border-[#1B365D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAE7E2] text-[#1B365D]">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C9C2B6] bg-[#EAE7E2] px-2.5 py-1 text-xs font-medium text-[#1B365D]">
                      <Star aria-hidden="true" className="h-3.5 w-3.5 fill-[#1B365D]" />
                      {rating} · {count} {count === 1 ? "service" : "services"}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-[#141C2B]">
                    {category}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#475569]">{subtitle}</p>
                  <div className="mt-auto border-t border-[#C9C2B6] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B365D] transition-colors group-hover:text-[#172B4D]">
                      Explore <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="mt-10 sm:mt-12" aria-labelledby="most-booked-heading">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
                MOST BOOKED
              </p>
              <span className="hidden h-px w-12 bg-[#C9C2B6] sm:block" aria-hidden="true" />
              <h2 id="most-booked-heading" className="sr-only">
                Most Booked Services
              </h2>
            </div>
            <Link href="/services" className={solidNavyButtonClass}>
              View all 9 services <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {mostBookedServices.map((service) => {
              return (
              <article
                key={service.id}
                className="flex flex-col h-full overflow-hidden rounded-2xl bg-[#FAF8F5]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-t-2xl">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={800}
                    height={600}
                    unoptimized
                    className={`block h-full w-full object-cover ${
                      service.image === "/images/skincare-facial-1.webp" ||
                      service.image === "/images/skincare-facial-2.webp"
                        ? ""
                        : "object-top"
                    }`}
                    style={
                      service.image === "/images/skincare-facial-1.webp" ||
                      service.image === "/images/skincare-facial-2.webp"
                        ? { objectPosition: "50% 60%" }
                        : undefined
                    }
                  />
                </div>
                <div className="flex flex-col flex-1 p-5 pb-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex rounded-full border border-[#C9C2B6] bg-[#EAE7E2] px-3 py-1 text-xs font-medium text-[#1B365D]">
                      {service.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[#141C2B]">
                      <Star aria-hidden="true" className="h-4 w-4 fill-[#1B365D] text-[#1B365D]" />
                      {service.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-[#1B365D] md:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1 truncate text-sm text-[#475569]">
                    {service.salon} <span className="text-[#C9C2B6]">•</span> with {service.stylist}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#141C2B]">
                    <span>{service.duration} min</span>
                    <span aria-hidden="true" className="text-[#C9C2B6]">•</span>
                    <span className="text-[#1B365D]">${service.price}</span>
                  </p>
                  <p className="mt-2 mb-6 line-clamp-1 text-sm leading-6 text-[#475569]">
                    {service.description}
                  </p>

                  <div className="mt-auto pt-3">
                    <Link
                      href={`/services/${service.id}`}
                      className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#172B4D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </article>
              )
            })}
          </div>
        </section>

        <section className="mt-14 sm:mt-16" aria-labelledby="how-it-works-heading">
          <div className="mb-6 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              A CALMER WAY TO BOOK
            </p>
            <h2 id="how-it-works-heading" className="mt-2 font-serif text-3xl text-[#141C2B] sm:text-4xl">
              How it works
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#475569]">
              A few clear steps from finding your service to feeling ready for your visit.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {howItWorksSteps.map(({ number, title, description, Icon }) => (
              <article key={number} className="flex h-full flex-col rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-5">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold text-[#1B365D]">{number}</span>
                  <Icon aria-hidden="true" className="h-5 w-5 text-[#1B365D]" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-[#141C2B]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 sm:mt-16" aria-labelledby="studios-heading">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              PEOPLE &amp; PLACES
            </p>
            <h2 id="studios-heading" className="mt-2 font-serif text-3xl text-[#141C2B] sm:text-4xl">
              Independent craft, personal care
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {studioHighlights.map(({ service, specialty }) => (
              <article key={service.id} className="flex h-full flex-col rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9C2B6] bg-[#EAE7E2] text-sm font-semibold text-[#1B365D]">
                    {service.salon
                      .split(/\s+/)
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-[#141C2B]">{service.salon}</h3>
                    <p className="mt-0.5 truncate text-sm text-[#475569]">with {service.stylist}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#475569]">{specialty}</p>
                <Link
                  href={`/services/${service.id}`}
                  className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[#1B365D] hover:text-[#172B4D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]"
                >
                  Explore services <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 overflow-hidden rounded-3xl border border-[#C9C2B6] bg-[#FAF8F5] sm:mt-16" aria-labelledby="trust-heading">
          <div className="grid gap-5 border-b border-[#C9C2B6] p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
            <div className="flex items-start gap-3">
              <Star aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 fill-[#1B365D] text-[#1B365D]" />
              <div>
                <p className="text-lg font-semibold text-[#1B365D]">{averageRating}/5 average rating</p>
                <p className="mt-1 text-sm text-[#475569]">Across our featured salon services.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]" />
              <div>
                <p className="text-sm font-semibold text-[#141C2B]">Clear expectations</p>
                <p className="mt-1 text-sm leading-6 text-[#475569]">Service details and salon policies are shown before confirmation.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock3 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]" />
              <div>
                <p className="text-sm font-semibold text-[#141C2B]">Flexible changes</p>
                <p className="mt-1 text-sm leading-6 text-[#475569]">Each studio shares its rescheduling and cancellation notice rules.</p>
              </div>
            </div>
          </div>

          <blockquote className="border-b border-[#C9C2B6] px-5 py-5 text-center font-serif text-lg italic leading-7 text-[#141C2B] sm:px-7">
            “It felt easy to understand my options and choose a time that worked.”
            <span className="mt-2 block font-sans text-xs not-italic text-[#475569]">— SalonBook guest</span>
          </blockquote>

          <div className="px-5 py-7 sm:px-7">
            <div className="mb-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
                QUICK FAQ
              </p>
              <h2 id="trust-heading" className="mt-2 font-serif text-2xl text-[#141C2B] sm:text-3xl">
                A few helpful answers
              </h2>
            </div>
            <div className="border-t border-[#C9C2B6]">
              {quickFaqs.map((faq) => (
                <details key={faq.question} className="group border-b border-[#C9C2B6] py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#141C2B] outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D]">
                    {faq.question}
                    <span aria-hidden="true" className="text-lg font-normal text-[#1B365D] group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-[#475569]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 bg-[#172B4D] px-5 py-7 text-center text-white sm:flex-row sm:px-7 sm:text-left">
            <div>
              <h2 className="font-serif text-2xl">Find your next moment of care.</h2>
              <p className="mt-1 text-sm text-[#CBD5E1]">Browse local services at your own pace.</p>
            </div>
            <Link
              href="/services"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#FAF8F5] px-5 py-2.5 text-sm font-semibold text-[#1B365D] transition-colors hover:bg-[#EAE7E2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#172B4D]"
            >
              Browse Services <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
