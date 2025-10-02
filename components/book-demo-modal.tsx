"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import Image from "next/image"

type Ctx = {
  open: () => void
  close: () => void
}

const BookDemoCtx = createContext<Ctx | null>(null)

export function useBookDemo() {
  const ctx = useContext(BookDemoCtx)
  if (!ctx) throw new Error("useBookDemo must be used within BookDemoProvider")
  return ctx
}

export function BookDemoProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])

  return (
    <BookDemoCtx.Provider value={{ open, close }}>
      {children}
      <BookDemoDialog isOpen={isOpen} onOpenChange={setIsOpen} />
    </BookDemoCtx.Provider>
  )
}

function BookDemoDialog({
  isOpen,
  onOpenChange,
}: {
  isOpen: boolean
  onOpenChange: (v: boolean) => void
}) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)
    const form = new FormData(e.currentTarget)
    const payload = Object.fromEntries(form.entries())

    try {
      const res = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error("Failed to submit")
      setSuccess(true)
      ;(e.currentTarget as HTMLFormElement).reset()
    } catch (err: any) {
      setError(err?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg overflow-hidden p-0">
        <div className="relative">
          <Image
            src="/images/modal-bg.jpg"
            alt=""
            width={1200}
            height={800}
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10"
            priority
          />
          <div className="p-6">
            <DialogHeader>
              <DialogTitle>Book a Free Class</DialogTitle>
              <DialogDescription>
                Fill in your details and we&apos;ll reach out to schedule your session.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={onSubmit} className="space-y-4" aria-label="Book a Free Class form">
              <div className="grid gap-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="h-10 rounded-md border px-3 text-sm"
                  placeholder="Your full name"
                />
              </div>

              <div className="grid gap-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email ID
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="h-10 rounded-md border px-3 text-sm"
                  placeholder="you@gmail.com"
                />
              </div>

              <div className="grid gap-2">
                <label className="text-sm font-medium">Phone Number</label>
                <div className="flex gap-2">
                  <select
                    name="countryCode"
                    aria-label="Country code"
                    className="h-10 min-w-20 rounded-md border px-2 text-sm"
                    defaultValue="+91"
                    required
                  >
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                    <option value="+61">+61</option>
                    <option value="+91">+91</option>
                  </select>
                  <input
                    name="phone"
                    inputMode="tel"
                    pattern="[0-9]{6,15}"
                    required
                    className="h-10 flex-1 rounded-md border px-3 text-sm"
                    placeholder="Phone number"
                  />
                </div>
              </div>

              {success && <p className="text-sm text-green-600">Thanks! We&apos;ll contact you shortly.</p>}
              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="bg-blue-600 text-white hover:bg-blue-700"
                  disabled={loading}
                  aria-label="Submit booking request"
                >
                  {loading ? "Submitting..." : "Book Now"}
                </Button>
              </div>
            </form>

            <p className="mt-2 text-xs text-gray-500">
              We&apos;ll never share your information.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
