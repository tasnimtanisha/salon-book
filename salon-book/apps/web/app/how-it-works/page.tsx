import Link from "next/link"
import { ArrowRight, Check, Clock3, ShieldCheck } from "lucide-react"

const clientSteps = [
  {
    number: "01",
    title: "Browse Services",
    description: "Filter by category and duration, with clear pricing for every service.",
  },
  {
    number: "02",
    title: "Choose a Slot",
    description: "Pick a date, time, and stylist with real-time availability checks.",
  },
  {
    number: "03",
    title: "Confirm Booking",
    description: "Review a transparent appointment summary before you confirm.",
  },
  {
    number: "04",
    title: "Show Up & Relax",
    description: "Arrive ready for your reserved appointment, without waiting to book.",
  },
]

const salonSteps = [
  {
    number: "01",
    title: "List services & durations",
    description: "Help guests understand what you offer and how much time to set aside.",
  },
  {
    number: "02",
    title: "Set working hours",
    description: "Share availability that fits your schedule and the way you work.",
  },
  {
    number: "03",
    title: "Manage appointments smoothly",
    description: "Keep upcoming appointments clear and your day running calmly.",
  },
]

const faqs = [
  {
    question: "How do I reschedule?",
    answer:
      "Use the rescheduling details provided with your appointment. The salon’s notice requirements are made clear before you confirm.",
  },
  {
    question: "Is my slot guaranteed?",
    answer:
      "A time is confirmed once the salon accepts the appointment. Availability checks help prevent overlapping bookings.",
  },
  {
    question: "Are there hidden fees?",
    answer:
      "No. Service pricing and any applicable fees are shown before you confirm, so you know what to expect.",
  },
  {
    question: "How do salons join?",
    answer:
      "Salon owners and independent stylists can share their salon details and service information with SalonBook for review.",
  },
]

export default function HowItWorksPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#EAE7E2] px-4 py-12 text-[#141C2B] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <header className="border-b border-[#C9C2B6] pb-12 sm:pb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B365D]">
            HOW IT WORKS
          </p>
          <h1 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-[#141C2B] sm:text-5xl lg:text-6xl">
            How SalonBook works
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#475569] sm:text-lg sm:leading-8">
            Find the right salon, understand what to expect, and choose a time
            with confidence. Clear availability helps keep every appointment
            calm and conflict-free.
          </p>
        </header>

        <section className="py-12 sm:py-16" aria-labelledby="clients-heading">
          <div className="mb-7 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              FOR CLIENTS
            </p>
            <h2 id="clients-heading" className="mt-3 font-serif text-3xl tracking-tight text-[#141C2B] sm:text-4xl">
              Four simple steps to feeling ready.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clientSteps.map((step) => (
              <article key={step.number} className="rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-6">
                <p className="font-serif text-3xl font-semibold tracking-tight text-[#1B365D]">
                  {step.number}
                </p>
                <h3 className="mt-5 text-lg font-semibold text-[#141C2B]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#475569]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-[#C9C2B6] py-12 sm:py-16" aria-labelledby="salons-heading">
          <div className="mb-7 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              FOR SALONS &amp; STYLISTS
            </p>
            <h2 id="salons-heading" className="mt-3 font-serif text-3xl tracking-tight text-[#141C2B] sm:text-4xl">
              A smoother rhythm for your workday.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#475569]">
              Share the details guests need, set a schedule that works for you,
              and manage appointments with clarity.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {salonSteps.map((step) => (
              <article key={step.number} className="rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-6">
                <p className="text-sm font-semibold tracking-[0.12em] text-[#1B365D]">
                  {step.number}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-[#141C2B]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#475569]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-[#C9C2B6] py-12 sm:py-14" aria-labelledby="policies-heading">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              POLICIES &amp; WHAT TO EXPECT
            </p>
            <h2 id="policies-heading" className="mt-3 font-serif text-3xl tracking-tight text-[#141C2B] sm:text-4xl">
              Clarity before every visit.
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 lg:divide-x lg:divide-[#C9C2B6]">
            <article className="border-b border-[#C9C2B6] py-6 lg:border-b-0 lg:py-0 lg:pr-10">
              <div className="flex items-center gap-3">
                <ShieldCheck aria-hidden="true" className="h-5 w-5 text-[#1B365D]" />
                <h3 className="text-lg font-semibold text-[#141C2B]">
                  Transparent Pricing &amp; Safety
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-[#475569]">
                Service details and prices are shown up front, with no hidden
                fees. Availability is checked before a time is confirmed to help
                prevent double-bookings. Salons share the care and preparation
                details guests need before they arrive.
              </p>
            </article>
            <article className="py-6 lg:py-0 lg:pl-10">
              <div className="flex items-center gap-3">
                <Clock3 aria-hidden="true" className="h-5 w-5 text-[#1B365D]" />
                <h3 className="text-lg font-semibold text-[#141C2B]">
                  Rescheduling &amp; Cancellations
                </h3>
              </div>
              <p className="mt-3 text-sm leading-7 text-[#475569]">
                Each salon sets its own notice period and cancellation terms.
                Review those rules alongside the appointment details before
                confirming, and follow the instructions included with your
                appointment if plans change.
              </p>
            </article>
          </div>
        </section>

        <section className="py-12 sm:py-16" aria-labelledby="faq-heading">
          <div className="mb-7 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              QUICK FAQ
            </p>
            <h2 id="faq-heading" className="mt-3 font-serif text-3xl tracking-tight text-[#141C2B] sm:text-4xl">
              A few helpful answers.
            </h2>
          </div>
          <div className="border-t border-[#C9C2B6]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-[#C9C2B6] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-[#141C2B] outline-none marker:hidden focus-visible:ring-2 focus-visible:ring-[#1B365D]">
                  {faq.question}
                  <span aria-hidden="true" className="text-xl font-normal text-[#1B365D] group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl pr-8 text-sm leading-7 text-[#475569]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-[#C9C2B6] pt-10 text-center" aria-label="Browse salon services">
          <p className="text-base text-[#475569]">
            Ready to find a service that feels right?
          </p>
          <Link
            href="/services"
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EAE7E2]"
          >
            Browse Services
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </main>
  )
}
