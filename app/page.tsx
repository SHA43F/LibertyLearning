"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ProgramCard } from "@/components/program-card"
import { Solutions } from "@/components/solutions"
import { useBookDemo } from "@/components/book-demo-modal"

function Hero() {
  const { open } = useBookDemo()
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/education-background.jpg"
        alt=""
        width={1600}
        height={800}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
        priority
      />
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="max-w-3xl rounded-2xl border bg-white/70 p-6 backdrop-blur transition-shadow duration-300 hover:shadow-md md:p-8">
            <h1 className="text-balance text-3xl font-bold text-gray-900 md:text-5xl">Learn with Liberty Learning</h1>
            <p className="mt-3 text-pretty text-sm text-gray-700 md:text-base">
              Liberty Learning – Empowering Students, Adults & Elders through Digital Tutoring
            </p>
            <ul className="mt-5 grid gap-3 text-sm text-gray-700 md:grid-cols-2">
              <li className="rounded-lg border bg-white/70 p-3">Personalized plans for every learner</li>
              <li className="rounded-lg border bg-white/70 p-3">Interactive sessions that build confidence</li>
              <li className="rounded-lg border bg-white/70 p-3">Experienced tutors across core subjects</li>
              <li className="rounded-lg border bg-white/70 p-3">Flexible schedules for busy families</li>
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={open} className="bg-blue-600 text-white hover:bg-blue-700">
                Book a Free Class
              </Button>
              <Link href="/programs" className="text-sm font-medium text-blue-700 hover:underline">
                Explore Programs
              </Link>
            </div>
          </div>

          <div className="relative h-64 w-full overflow-hidden rounded-2xl md:h-[360px]">
            <Image
              src="/images/Home_Page_Image.jpg"
              alt="Students learning online with a tutor"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ProgramsPreview() {
  return (
    <section className="relative">
      <Image
        src="/images/bg-grid.jpg"
        alt=""
        width={1600}
        height={800}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between rounded-2xl border bg-white/70 p-6 backdrop-blur transition-shadow duration-300 hover:shadow-md">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 md:text-3xl">Programs</h2>
            <p className="mt-1 text-sm text-gray-600">For Kids and Elders</p>
          </div>
          <Link href="/programs" className="text-sm font-medium text-blue-700 hover:underline">
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProgramCard
            title="Kids: School Subjects (up to grade 9)"
            description="Clear concepts and excel in core subjects with personalized guidance."
            imageSrc="/programs/school.jpg"
            imageAlt="Kids learning school subjects"
            showCta={false}
            colorVariant="blue"
          />
          <ProgramCard
            title="Kids: Spoken English"
            description="Improve fluency, pronunciation, and real-world speaking skills."
            imageSrc="/programs/spoken-kids.jpg"
            imageAlt="Child practicing spoken English"
            showCta={false}
            colorVariant="teal"
          />
          <ProgramCard
            title="Kids: Math Tricks"
            description="Fun techniques to solve problems faster and smarter."
            imageSrc="/programs/math-tricks.jpg"
            imageAlt="Math tricks concept"
            showCta={false}
            colorVariant="amber"
          />
          <ProgramCard
            title="Kids: Drawing"
            description="Boost creativity through structured drawing lessons."
            imageSrc="/programs/drawing.jpg"
            imageAlt="Drawing with colored pencils"
            showCta={false}
            colorVariant="emerald"
          />
          <ProgramCard
            title="Elders: Spoken English"
            description="Simple, supportive lessons for everyday conversations."
            imageSrc="/programs/spoken-elders.jpg"
            imageAlt="Elder practicing spoken English"
            showCta={false}
            colorVariant="blue"
          />
          <ProgramCard
            title="Elders: Reading & Writing"
            description="Build essential reading and writing skills at a comfortable pace."
            imageSrc="/programs/reading-writing.jpg"
            imageAlt="Adult reading and writing"
            showCta={false}
            colorVariant="teal"
          />
        </div>
      </div>
    </section>
  )
}

function BenefitsSection() {
  return (
    <section className="relative">
      <Image
        src="/images/bg-grid.jpg"
        alt=""
        width={1600}
        height={900}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-balance text-center text-2xl font-bold text-gray-900 md:text-3xl">
          Why Students Love Learning With Us
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-pretty text-center text-sm text-gray-600">
          Engaging, supportive, and tailored to each learner&apos;s goals.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-blue-200 bg-blue-50/80 p-6 text-center backdrop-blur transition-all duration-300 hover:shadow-lg">
            <h3 className="font-semibold text-gray-900">Interactive Learning</h3>
            <p className="mt-2 text-sm text-gray-700">
              Hands-on activities and discussions keep lessons lively and effective.
            </p>
          </div>
          <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-6 text-center backdrop-blur transition-all duration-300 hover:shadow-lg">
            <h3 className="font-semibold text-gray-900">Personalized Attention</h3>
            <p className="mt-2 text-sm text-gray-700">One-on-one focus ensures every concept is clearly understood.</p>
          </div>
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 text-center backdrop-blur transition-all duration-300 hover:shadow-lg">
            <h3 className="font-semibold text-gray-900">Building Strong Foundations</h3>
            <p className="mt-2 text-sm text-gray-700">We reinforce the basics to unlock long-term academic growth.</p>
          </div>
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6 text-center backdrop-blur transition-all duration-300 hover:shadow-lg">
            <h3 className="font-semibold text-gray-900">Creative Approach</h3>
            <p className="mt-2 text-sm text-gray-700">
              Encouraging creativity helps students stay motivated and curious.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function BookNowBanner() {
  const { open } = useBookDemo()
  return (
    <section className="relative">
      <Image
        src="/images/bg-icons.jpg"
        alt=""
        width={1600}
        height={800}
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
      />
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border bg-blue-50/80 p-6 backdrop-blur transition-shadow duration-300 hover:shadow-md md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-semibold text-blue-900">Book a Free Session</h3>
            <p className="text-sm text-blue-900/80">Try a class on us — no obligation.</p>
          </div>
          <Button onClick={open} className="bg-blue-600 text-white hover:bg-blue-700">
            Book Now
          </Button>
        </div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Solutions />
      <ProgramsPreview />
      <BenefitsSection />
      <BookNowBanner />
    </>
  )
}
