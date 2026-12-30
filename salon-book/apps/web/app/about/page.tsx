import {
  CalendarDays,
  Check,
  MapPin,
  Scissors,
  ShieldCheck,
  Star,
  Store,
} from "lucide-react"

const principles = [
  "Calm, unhurried experiences",
  "Respect for everyone’s time",
  "Clean, thoughtful care",
  "Clear expectations at every step",
]

const metrics = [
  {
    label: "Verified Salons",
    value: "25+",
    caption: "Independent spaces, thoughtfully reviewed.",
    Icon: Store,
  },
  {
    label: "Service Categories",
    value: "5",
    caption: "A considered range of care and craft.",
    Icon: Scissors,
  },
  {
    label: "Appointments Hosted",
    value: "500+",
    caption: "Moments of care made a little easier.",
    Icon: CalendarDays,
  },
  {
    label: "Average Rating",
    value: "4.9/5",
    caption: "A reflection of trust and thoughtful service.",
    Icon: Star,
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#EAE7E2] px-4 py-12 text-[#141C2B] sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <section className="border-b border-[#C9C2B6] pb-12 sm:pb-16" aria-labelledby="about-heading">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B365D]">
            ABOUT SALONBOOK
          </p>
          <h1
            id="about-heading"
            className="mt-5 max-w-5xl font-serif text-4xl leading-[1.08] tracking-tight text-[#141C2B] sm:text-5xl lg:text-7xl"
          >
            Built to help clients and stylists{" "}
            <span className="text-[#1B365D]">book calm.</span>
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-7 text-[#475569] sm:text-lg sm:leading-8">
            SalonBook brings a quieter rhythm to salon care—helping guests find
            trusted professionals and helping independent stylists give every
            appointment their full attention.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#475569]">
            <p className="inline-flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-4 w-4 text-[#1B365D]" />
              Salons in your neighborhood
            </p>
            <p className="inline-flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[#1B365D]" />
              Verified providers · transparent availability
            </p>
          </div>
        </section>

        <section className="border-b border-[#C9C2B6] py-12 sm:py-16" aria-labelledby="glance-heading">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#1B365D]">
              AT A GLANCE
            </p>
            <h2 id="glance-heading" className="mt-3 font-serif text-3xl tracking-tight text-[#141C2B] sm:text-4xl">
              A little about our community.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#475569]">
              A growing network built around thoughtful service and a calmer way
              to care for yourself.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map(({ label, value, caption, Icon }) => (
              <article
                key={label}
                className="flex flex-col items-center rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-6 text-center"
              >
                <Icon aria-hidden="true" className="h-6 w-6 text-[#1B365D]" />
                <p className="mt-5 font-serif text-3xl font-semibold tracking-tight text-[#1B365D]">
                  {value}
                </p>
                <h3 className="mt-2 text-sm font-semibold text-[#141C2B]">
                  {label}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  {caption}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16" aria-labelledby="mission-heading">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#1B365D]">
              OUR MISSION
            </p>
            <h2 id="mission-heading" className="mt-3 font-serif text-3xl tracking-tight text-[#141C2B] sm:text-4xl">
              Care that feels considered.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-7 text-[#475569]">
              <p>
                For clients, we make it easier to discover a salon that feels
                right, understand what to expect, and arrive with confidence.
                The experience should feel calm from the first search onward.
              </p>
              <p>
                For salon owners and independent stylists, SalonBook offers a
                clear place to share their work and connect with guests—while
                protecting the time and attention that good craft deserves.
              </p>
            </div>
          </div>

          <aside className="rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-6 sm:p-8" aria-labelledby="values-heading">
            <h2 id="values-heading" className="font-serif text-2xl text-[#141C2B] sm:text-3xl">
              What we stand for
            </h2>
            <ul className="mt-6 space-y-4">
              {principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3 text-base leading-7 text-[#475569]">
                  <Check aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-[#1B365D]" />
                  <span>{principle}</span>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </div>
    </main>
  )
}
