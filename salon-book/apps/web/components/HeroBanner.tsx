import Link from "next/link"

const salonImageUrl =
  "https://i.ibb.co.com/wNn2nGFp/Gemini-Generated-Image-ccdf4deb1ff6fe21.jpg"

export default function HeroBanner() {
  return (
    <section
      aria-labelledby="hero-banner-heading"
      className="relative flex min-h-[460px] items-center overflow-hidden rounded-3xl border border-[#C9C2B6] bg-cover bg-center bg-no-repeat sm:min-h-[500px] lg:min-h-[520px]"
      style={{ backgroundImage: `url("${salonImageUrl}")` }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#141C2B]/95 via-[#141C2B]/75 to-transparent"
      />

      <div className="relative z-10 w-full max-w-3xl px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
        <span className="mb-6 inline-flex items-center rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white shadow-sm backdrop-blur-md">
          Online Salon Appointments
        </span>

        <h1
          id="hero-banner-heading"
          className="max-w-2xl font-serif text-4xl leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Calm care, tailored to your schedule.
        </h1>

        <p className="mt-5 max-w-xl text-base leading-7 text-[#FAF8F5] sm:text-lg sm:leading-8">
          Browse hair, skin, and spa services, pick an open slot in seconds, and
          confirm your booking with transparent pricing.
        </p>

        <Link
          href="/services"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#1B365D] px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#141C2B]"
        >
          Explore Salon Services
        </Link>
      </div>
    </section>
  )
}
