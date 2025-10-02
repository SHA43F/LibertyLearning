"use client"

import { Button } from "@/components/ui/button"
import { Timeline } from "@/components/timeline"
import { useBookDemo } from "@/components/book-demo-modal"
import Image from "next/image"

function VisionMission() {
  return (
    <section className="relative">
      <Image
        src="/images/bg-grid.jpg"
        alt=""
        width={1600}
        height={900}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
      />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-6 text-center backdrop-blur transition-all duration-300 hover:shadow-lg">
          <h2 className="text-balance text-lg font-semibold text-gray-900 md:text-xl">Vision</h2>
          <p className="mt-2 text-pretty text-sm text-gray-700">
            A world where every learner—kids, adults, and elders—can access high-quality tutoring that builds knowledge,
            confidence, and lifelong skills.
          </p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 text-center backdrop-blur transition-all duration-300 hover:shadow-lg">
          <h2 className="text-balance text-lg font-semibold text-gray-900 md:text-xl">Mission</h2>
          <p className="mt-2 text-pretty text-sm text-gray-700">
            Liberty Learning solves education and English fluency challenges through personalized, digital tutoring that
            adapts to learner needs and empowers them to succeed.
          </p>
        </div>
      </div>
    </section>
  )
}

function Socials() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12">
      <h3 className="text-sm font-semibold text-gray-900">Connect</h3>
      <ul className="mt-2 flex items-center gap-4 text-sm">
        <li>
          <a
            className="text-blue-700 hover:underline"
            href="https://example.com/instagram"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>
        </li>
        <li>
          <a
            className="text-blue-700 hover:underline"
            href="https://example.com/facebook"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
        </li>
        <li>
          <a
            className="text-blue-700 hover:underline"
            href="https://example.com/linkedin"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </section>
  )
}

function Cta() {
  const { open } = useBookDemo()
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12">
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border bg-blue-50/80 p-6 backdrop-blur transition-shadow duration-300 hover:shadow-md md:flex-row md:items-center">
        <div>
          <h3 className="text-lg font-semibold text-blue-900">Ready to start?</h3>
          <p className="text-sm text-blue-900/80">Book a free demo class today.</p>
        </div>
        <Button onClick={open} className="bg-blue-600 text-white hover:bg-blue-700">
          Book Free Demo
        </Button>
      </div>
    </section>
  )
}

function AboutHero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-12">
      <div className="relative overflow-hidden rounded-2xl border">
        <Image
          src="/images/about-hero.jpg"
          alt=""
          width={1600}
          height={600}
          className="h-48 w-full object-cover md:h-64"
          priority
        />
        <div className="absolute inset-0 bg-black/30" aria-hidden="true" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h1 className="text-balance text-2xl font-bold text-white md:text-3xl">About Liberty Learning</h1>
          <p className="mt-2 max-w-2xl text-pretty text-white/90 text-sm">
            Building confidence and lifelong skills through personalized tutoring.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <VisionMission />
      <Timeline />
      <Socials />
      <Cta />
    </>
  )
}
