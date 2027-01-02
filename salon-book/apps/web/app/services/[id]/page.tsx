"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { ArrowLeft, CheckCircle2, Clock3, Star } from "lucide-react"

import { salonServicesById } from "@/lib/services-data"

const timeSlots = ["10:00 AM", "1:00 PM", "3:00 PM", "6:00 PM"]

function toLocalDateValue(date: Date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function formatBookingDate(dateValue: string) {
  if (!dateValue) return "Choose a date"

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${dateValue}T12:00:00`))
}

export default function ServiceDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const service = salonServicesById[id]
  const serviceImage = service?.image || salonServicesById[id]?.image
  const [minimumDate, setMinimumDate] = React.useState("")
  const [bookingPanelHeight, setBookingPanelHeight] = React.useState(520)
  const bookingPanelRef = React.useRef<HTMLElement | null>(null)
  const [bookingDate, setBookingDate] = React.useState("")
  const [selectedTime, setSelectedTime] = React.useState("")
  const [note, setNote] = React.useState("")
  const [confirmed, setConfirmed] = React.useState(false)

  React.useEffect(() => {
    setMinimumDate(toLocalDateValue(new Date()))
  }, [])

  React.useEffect(() => {
    const bookingPanel = bookingPanelRef.current
    if (!bookingPanel) return

    const updateImageHeight = () => {
      setBookingPanelHeight(Math.ceil(bookingPanel.getBoundingClientRect().height))
    }

    updateImageHeight()
    if (typeof ResizeObserver === "undefined") return

    const observer = new ResizeObserver(updateImageHeight)
    observer.observe(bookingPanel)
    return () => observer.disconnect()
  }, [service?.id])

  if (!service) {
    return (
      <main className="flex min-h-[calc(100vh-4rem)] items-center bg-[#EAE7E2] px-4 py-16 text-[#141C2B] sm:px-6 lg:px-8">
        <section className="mx-auto w-full max-w-xl rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] px-6 py-12 text-center">
          <h1 className="font-serif text-3xl text-[#141C2B]">Service not found</h1>
          <p className="mt-3 text-sm leading-6 text-[#475569]">
            This service may have moved or is no longer available. Browse the
            current services to find the right fit.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1B365D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to Browse Services
          </Link>
        </section>
      </main>
    )
  }

  function updateBookingDate(value: string) {
    setBookingDate(value)
    setSelectedTime("")
    setConfirmed(false)
  }

  function selectTime(time: string) {
    setSelectedTime(time)
    setConfirmed(false)
  }

  function confirmBooking() {
    if (!bookingDate || !selectedTime) return
    setConfirmed(true)
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#EAE7E2] px-4 py-10 text-[#141C2B] sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-[#1B365D] outline-none transition-colors hover:text-[#122642] focus-visible:ring-2 focus-visible:ring-[#1B365D]"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to Browse Services
        </Link>

        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div
              className="relative aspect-[4/3] min-h-[260px] w-full overflow-hidden rounded-2xl bg-[#FAF8F5] lg:aspect-auto lg:h-[var(--booking-panel-height)]"
              style={{ "--booking-panel-height": `${bookingPanelHeight}px` } as React.CSSProperties}
            >
              {serviceImage && (
                <Image
                  src={serviceImage}
                  alt={service.title}
                  fill
                  unoptimized
                  className={`h-full w-full object-cover ${
                    serviceImage === "/images/skincare-facial-1.webp" ||
                    serviceImage === "/images/skincare-facial-2.webp"
                      ? ""
                      : "object-top"
                  }`}
                  style={
                    serviceImage === "/images/skincare-facial-1.webp" ||
                    serviceImage === "/images/skincare-facial-2.webp"
                      ? { objectPosition: "50% 60%" }
                      : undefined
                  }
                />
              )}
            </div>

            <section className="mt-10 max-w-4xl" aria-labelledby="service-title">
              <span className="inline-flex rounded-full border border-[#C9C2B6] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#1B365D]">
                {service.category}
              </span>
              <h1 id="service-title" className="mt-5 font-serif text-4xl leading-tight tracking-tight text-[#141C2B] sm:text-5xl">
                {service.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                <span className="font-semibold text-[#141C2B]">{service.salon}</span>
                <span className="text-[#475569]">with {service.stylist}</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#141C2B]">
                  <Star aria-hidden="true" className="h-4 w-4 fill-[#1B365D] text-[#1B365D]" />
                  {service.rating.toFixed(1)}
                </span>
              </div>
              <p className="mt-7 text-base leading-8 text-[#475569] sm:text-lg">
                {service.details}
              </p>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-y border-[#C9C2B6] py-5">
                <div className="flex items-center gap-3">
                  <Clock3 aria-hidden="true" className="h-5 w-5 text-[#1B365D]" />
                  <div>
                    <p className="text-xs text-[#475569]">Duration</p>
                    <p className="mt-1 text-sm font-semibold text-[#141C2B]">{service.duration} minutes</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[#475569]">Transparent price</p>
                  <p className="mt-1 text-lg font-semibold text-[#1B365D]">${service.price}</p>
                </div>
              </div>
              <section className="mt-8" aria-labelledby="preparation-heading">
                <h2 id="preparation-heading" className="font-serif text-2xl text-[#141C2B]">
                  Before your visit
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#475569]">{service.preparation}</p>
                <p className="mt-3 text-sm leading-7 text-[#475569]">
                  Please review the salon’s rescheduling and cancellation notice rules before confirming your appointment.
                </p>
              </section>
            </section>
          </div>

          <aside ref={(element) => { bookingPanelRef.current = element }} className="self-start rounded-2xl border border-[#C9C2B6] bg-[#FAF8F5] p-5 shadow-sm sm:p-7 lg:col-span-5 lg:sticky lg:top-24" aria-labelledby="booking-panel-heading">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#1B365D]">
                PLAN YOUR VISIT
              </p>
              <h2 id="booking-panel-heading" className="mt-2 font-serif text-2xl text-[#141C2B]">
                Choose a date &amp; time
              </h2>
            </div>

            <div className="mt-6">
              <label htmlFor="booking-date" className="text-sm font-semibold text-[#141C2B]">
                Appointment date
              </label>
              <input
                id="booking-date"
                type="date"
                min={minimumDate || undefined}
                value={bookingDate}
                required
                onChange={(event) => updateBookingDate(event.target.value)}
                className="mt-2 h-12 w-full rounded-xl border border-[#C9C2B6] bg-white px-3 text-sm text-[#141C2B] outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/20"
              />
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold text-[#141C2B]">Available times</legend>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {timeSlots.map((time) => {
                  const selected = selectedTime === time
                  return (
                    <button
                      key={time}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => selectTime(time)}
                      className={`min-h-12 rounded-lg border px-2 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] ${
                        selected
                          ? "border-[#1B365D] bg-[#1B365D] text-white"
                          : "border-[#C9C2B6] bg-white text-[#141C2B] hover:border-[#1B365D] hover:text-[#1B365D]"
                      }`}
                    >
                      {time}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="mt-6">
              <label htmlFor="booking-note" className="text-sm font-semibold text-[#141C2B]">
                Note for the salon <span className="font-normal text-[#475569]">(optional)</span>
              </label>
              <textarea
                id="booking-note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                maxLength={300}
                rows={3}
                placeholder="Share a preference or anything helpful to know"
                className="mt-2 w-full resize-y rounded-xl border border-[#C9C2B6] bg-white px-3 py-2.5 text-sm leading-6 text-[#141C2B] outline-none placeholder:text-[#475569] focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/20"
              />
            </div>

            <div className="mt-6 rounded-xl border border-[#C9C2B6] bg-white p-4" aria-live="polite">
              <h3 className="text-sm font-semibold text-[#141C2B]">Booking summary</h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#475569]">Service</dt>
                  <dd className="text-right font-medium text-[#141C2B]">{service.title}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#475569]">Date</dt>
                  <dd className="text-right font-medium text-[#141C2B]">{formatBookingDate(bookingDate)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#475569]">Time</dt>
                  <dd className="text-right font-medium text-[#141C2B]">{selectedTime || "Choose a time"}</dd>
                </div>
                <div className="flex justify-between gap-4 border-t border-[#C9C2B6] pt-3">
                  <dt className="font-semibold text-[#141C2B]">Total</dt>
                  <dd className="font-semibold text-[#1B365D]">${service.price}</dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={confirmBooking}
              disabled={!bookingDate || !selectedTime}
              className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#1B365D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#122642] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm Booking
            </button>

            {confirmed && (
              <p role="status" className="mt-4 flex items-start gap-2 rounded-xl border border-[#C9C2B6] bg-[#EAE7E2] p-3 text-sm leading-6 text-[#141C2B]">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]" />
                <span>
                  Demo confirmation saved. No appointment request or payment has
                  been sent.
                </span>
              </p>
            )}
            <p className="mt-3 text-center text-xs text-[#475569]">
              Demo booking only — no payment is taken.
            </p>
          </aside>
        </div>

      </div>
    </main>
  )
}
