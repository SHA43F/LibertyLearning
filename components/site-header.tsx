"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useBookDemo } from "./book-demo-modal"
import Image from "next/image"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { open } = useBookDemo()

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-4 min-w-0">
          {/* increase icon height for better visual balance with larger title */}
          <Image src="/images/logo.jpeg" alt="" width={40} height={40} priority className="h-9 w-9 md:h-11 md:w-11" />
          {/* increase title wordmark height and keep it fitting the header; limit width on small screens */}
          <Image
            src="/images/title.jpeg"
            alt="Liberty Learning"
            width={320}
            height={40}
            priority
            className="h-9 md:h-12 w-auto max-w-[55vw] md:max-w-none"
          />
          <span className="sr-only">Liberty Learning - Home</span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium text-gray-700 hover:text-gray-900",
                pathname === item.href && "text-blue-700",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button onClick={open} className="bg-blue-600 text-white hover:bg-blue-700" aria-label="Book a Free Class">
            Book Free Class
          </Button>
        </div>
      </div>
    </header>
  )
}
