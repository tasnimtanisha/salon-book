"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Star } from "lucide-react"

import { salonServices, serviceCategories } from "@/lib/services-data"

type SortOption =
  | "Featured"
  | "Price: Low to High"
  | "Price: High to Low"
  | "Duration: Shortest"

const categories = ["All", ...serviceCategories] as const

const sortOptions: SortOption[] = [
  "Featured",
  "Price: Low to High",
  "Price: High to Low",
  "Duration: Shortest",
]

export default function ServicesPage() {
  const [search, setSearch] = React.useState("")
  const [category, setCategory] = React.useState<(typeof categories)[number]>("All")
  const [sort, setSort] = React.useState<SortOption>("Featured")

  const filteredServices = React.useMemo(() => {
    const query = search.trim().toLowerCase()
    const matches = salonServices.filter((service) => {
      const matchesCategory = category === "All" || service.category === category
      const searchableText = [
        service.title,
        service.description,
        service.category,
        service.salon,
        service.stylist,
      ]
        .join(" ")
        .toLowerCase()

      return matchesCategory && (!query || searchableText.includes(query))
    })

    switch (sort) {
      case "Price: Low to High":
        return matches.sort((first, second) => first.price - second.price)
      case "Price: High to Low":
        return matches.sort((first, second) => second.price - first.price)
      case "Duration: Shortest":
        return matches.sort((first, second) => first.duration - second.duration)
      default:
        return matches
    }
  }, [category, search, sort])

  function resetFilters() {
    setSearch("")
    setCategory("All")
    setSort("Featured")
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#EAE7E2] px-4 py-12 text-[#141C2B] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <header className="border-b border-[#C9C2B6] pb-10 sm:pb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B365D]">
            OUR SERVICES
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight text-[#141C2B] sm:text-5xl lg:text-6xl">
            Browse Salon Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[#475569] sm:text-lg">
            Explore thoughtful care from local salons, compare clear service
            details, and find an appointment that fits your day.
          </p>
        </header>

        <section className="py-8 sm:py-10" aria-label="Search and filter salon services">
          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_240px]">
            <label className="relative block">
              <span className="sr-only">Search services, salons, or stylists</span>
              <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#475569]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search services, salons, or stylists"
                className="h-12 w-full rounded-xl border border-[#C9C2B6] bg-[#FAF8F5] pl-12 pr-4 text-sm text-[#141C2B] outline-none placeholder:text-[#475569] focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/20"
              />
            </label>

            <label className="flex items-center gap-3">
              <span className="shrink-0 text-sm font-medium text-[#475569]">Sort by</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
                className="h-12 min-w-0 flex-1 rounded-xl border border-[#C9C2B6] bg-[#FAF8F5] px-3 text-sm text-[#141C2B] outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/20"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter by category">
            {categories.map((item) => {
              const selected = category === item
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  aria-pressed={selected}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE7E2] ${
                    selected
                      ? "border-[#1B365D] bg-[#1B365D] text-white"
                      : "border-[#C9C2B6] bg-[#FAF8F5] text-[#475569] hover:border-[#1B365D] hover:text-[#1B365D]"
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </section>

        {filteredServices.length > 0 ? (
          <section aria-label="Salon services">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="text-sm text-[#475569]" aria-live="polite">
                {filteredServices.length} {filteredServices.length === 1 ? "service" : "services"}
              </p>
              {(search || category !== "All" || sort !== "Featured") && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-md text-sm font-semibold text-[#1B365D] underline decoration-[#C9C2B6] underline-offset-4 outline-none hover:decoration-[#1B365D] focus-visible:ring-2 focus-visible:ring-[#1B365D]"
                >
                  Reset Filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <article
                  key={service.id}
                  className="flex h-full flex-col rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-6 shadow-sm"
                >
                  {service.id === "signature-cut-finish" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/LXbWLCFS/Gemini-Generated-Image-eb2e457df00e0b39.jpg"
                        alt="Signature Cut & Finish"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "wash-cut-blowout" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/XfL1jQMh/Gemini-Generated-Image-eb2e457df00e0b39-1.jpg"
                        alt="Hair Color & Highlights"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "soft-layers-style" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/JRNHcFsT/Gemini-Generated-Image-eb2e457df00e0b39-5.jpg"
                        alt="Facial & Skin Care"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "gloss-tone-refresh" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/sZZXYJz/Gemini-Generated-Image-7c4e6e88b8dbd25f.jpg"
                        alt="Gloss & Tone Refresh"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "dimensional-balayage" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/Kc4t7S3G/Gemini-Generated-Image-7c4e6e88b8dbd25f-1.jpg"
                        alt="Dimensional Balayage"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "calm-clear-facial" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/gnGCDBT/Gemini-Generated-Image-d736ca3643d6bdfb.jpg"
                        alt="Calm & Clear Facial"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "restorative-massage" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/N6jCDp3T/Gemini-Generated-Image-c062366a58168c20.jpg"
                        alt="Restorative Massage"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "hydration-facial" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/5WzF0LRx/Gemini-Generated-Image-eb2e457df00e0b39-2.jpg"
                        alt="Bridal / Event Updo"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  {service.id === "scalp-reset" && (
                    <div className="mb-5 overflow-hidden rounded-xl border border-[#C9C2B6] bg-[#EAE7E2]">
                      <Image
                        src="https://i.ibb.co.com/JFQqwF1Y/Gemini-Generated-Image-c062366a58168c20-1.jpg"
                        alt="Scalp Reset Treatment"
                        width={800}
                        height={1067}
                        unoptimized
                        className="aspect-[4/5] w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex rounded-full border border-[#C9C2B6] bg-[#EAE7E2] px-3 py-1 text-xs font-medium text-[#1B365D]">
                      {service.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-[#141C2B]">
                      <Star aria-hidden="true" className="h-4 w-4 fill-[#1B365D] text-[#1B365D]" />
                      {service.rating.toFixed(1)}
                    </span>
                  </div>

                  <h2 className="mt-5 font-serif text-2xl font-semibold tracking-tight text-[#141C2B]">
                    {service.title}
                  </h2>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-[#475569]">
                    {service.description}
                  </p>

                  <div className="mt-5 border-t border-[#C9C2B6] pt-4">
                    <p className="text-sm font-medium text-[#141C2B]">{service.salon}</p>
                    <p className="mt-1 text-sm text-[#475569]">with {service.stylist}</p>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#475569]">Duration</p>
                      <p className="mt-1 text-sm font-semibold text-[#141C2B]">{service.duration} min</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-[#475569]">Transparent price</p>
                      <p className="mt-1 text-lg font-semibold text-[#1B365D]">${service.price}</p>
                    </div>
                  </div>

                  <Link
                    href={`/services/${service.id}`}
                    className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
                  >
                    Book Now
                  </Link>
                </article>
              ))}
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] px-6 py-14 text-center" aria-live="polite">
            <h2 className="font-serif text-2xl text-[#141C2B]">No services found</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#475569]">
              Try another search or category, or reset your filters to see all
              available services.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-[#1B365D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
            >
              Reset Filters
            </button>
          </section>
        )}
      </div>
    </main>
  )
}
