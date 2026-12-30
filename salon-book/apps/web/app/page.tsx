import HeroBanner from "@/components/HeroBanner"

export default function Page() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#EAE7E2] text-[#141C2B]">
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <HeroBanner />
        {/* Featured Services and Categories will go here */}
      </section>
    </main>
  )
}
