import Image from "next/image"
import { BookOpenCheck, MessageSquare, Sparkles } from "lucide-react"

export function Solutions() {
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
          Smart Solutions for Every Learner
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-pretty text-center text-sm text-gray-600">
          Personalized tutoring for kids, and practical English for adults & elders.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-teal-200 bg-teal-50/80 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg">
            <div className="mb-3 flex items-center gap-2">
              <BookOpenCheck className="h-5 w-5 text-teal-600" aria-hidden />
              <h3 className="font-semibold text-gray-900">Kids</h3>
            </div>
            <ul className="list-inside list-disc space-y-1 text-sm text-gray-700">
              <li>Personalized tutoring aligned with school curriculum</li>
              <li>Support for extracurriculars like drawing and math tricks</li>
              <li>Confidence-building through interactive sessions</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-6 backdrop-blur transition-all duration-300 hover:shadow-lg">
            <div className="mb-3 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-amber-600" aria-hidden />
              <h3 className="font-semibold text-gray-900">Elders</h3>
            </div>
            <ul className="list-inside list-disc space-y-1 text-sm text-gray-700">
              <li>Practical English for daily communication</li>
              <li>Speaking, reading & writing skills with simple steps</li>
              <li>Supportive environment to build confidence</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border bg-blue-50/80 p-6 backdrop-blur transition-all duration-300 hover:shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-blue-600" aria-hidden />
            <h3 className="font-semibold text-blue-900">Why Liberty Learning?</h3>
          </div>
          <p className="mt-2 text-sm text-blue-900/80">
            Experienced tutors, tailored lessons, and engaging sessions designed to help kids excel and adults/elders
            gain fluency with confidence.
          </p>
        </div>
      </div>
    </section>
  )
}
