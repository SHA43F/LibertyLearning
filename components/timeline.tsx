type Milestone = { year: string; title: string; description: string }

const milestones: Milestone[] = [
  { year: "2017", title: "Founded", description: "Liberty Learning is founded with a mission to empower learners." },
  { year: "2020", title: "Digital Expansion", description: "Moved lessons online to reach students everywhere." },
  { year: "2023", title: "5,000+ Students", description: "Tutored 5000+ students across grades and subjects." },
  { year: "2025", title: "1,200+ Elders Trained", description: "Helped 1200+ elders gain confidence in English." },
]

import Image from "next/image"

export function Timeline() {
  return (
    <section className="relative">
      <Image
        src="/images/bg-notes.jpg"
        alt=""
        width={1600}
        height={900}
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
      />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-2xl font-bold text-gray-900 md:text-3xl">Our Story</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-gray-600">
          A journey of empowering students, adults, and elders since 2017.
        </p>

        <ol className="relative mx-auto mt-8 max-w-3xl border-l pl-6">
          {milestones.map((m) => (
            <li key={m.year} className="mb-8 transition-all duration-300 hover:translate-x-[2px]">
              <div className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-green-600" aria-hidden />
              <div className="space-y-1 rounded-lg border bg-white/70 p-4 backdrop-blur hover:shadow-md">
                <div className="text-sm font-semibold text-blue-700">
                  {m.year} — {m.title}
                </div>
                <p className="text-sm text-gray-700">{m.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
