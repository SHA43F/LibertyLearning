import Image from "next/image"
import { ProgramCard } from "@/components/program-card"

export default function ProgramsPage() {
  return (
    <section className="relative">
      <Image
        src="/images/bg-grid.jpg"
        alt=""
        width={1600}
        height={900}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
        priority
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 overflow-hidden rounded-2xl border">
          <div className="relative h-48 w-full md:h-64">
            <Image src="/images/programs-hero.jpg" alt="" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h1 className="text-balance text-2xl font-bold text-white md:text-3xl">All Programs</h1>
              <p className="mt-2 max-w-2xl text-pretty text-sm text-white/90">
                Explore kids and elders programs. Each card includes a quick overview.
              </p>
            </div>
          </div>
        </div>

        <h2 className="mt-8 text-lg font-semibold text-gray-900">Kids</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProgramCard
            title="School Subjects (up to grade 9)"
            description="Master core subjects with personalized support aligned to the curriculum."
            imageSrc="/programs/school.jpg"
            imageAlt="Kids learning school subjects"
            showCta={false}
            colorVariant="blue"
          />
          <ProgramCard
            title="Spoken English"
            description="Build confidence in speaking through interactive, fun lessons."
            imageSrc="/programs/spoken-kids.jpg"
            imageAlt="Child practicing spoken English"
            showCta={false}
            colorVariant="teal"
          />
        </div>

        <h2 className="mt-10 text-lg font-semibold text-gray-900">Elders</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProgramCard
            title="Spoken English"
            description="Everyday conversation practice in a comfortable, supportive environment."
            imageSrc="/programs/spoken-elders.jpg"
            imageAlt="Elder practicing spoken English"
            showCta={false}
            colorVariant="blue"
          />
          <ProgramCard
            title="Confidence in Daily Communication"
            description="Practical skills to handle common real-world interactions."
            imageSrc="/programs/confidence.jpg"
            imageAlt="Confident adult communicating"
            showCta={false}
            colorVariant="amber"
          />
        </div>
      </div>
    </section>
  )
}
