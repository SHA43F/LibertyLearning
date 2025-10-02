"use client"

import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useBookDemo } from "./book-demo-modal"
import type { LucideIcon } from "lucide-react"

export function ProgramCard({
  title,
  description,
  icon: Icon,
  imageSrc,
  imageAlt,
  showCta = true,
  className,
  colorVariant,
}: {
  title: string
  description: string
  icon?: LucideIcon
  imageSrc?: string
  imageAlt?: string
  showCta?: boolean
  className?: string
  colorVariant?: "blue" | "teal" | "amber" | "emerald"
}) {
  const { open } = useBookDemo()

  const variantClasses: Record<string, string> = {
    blue: "border-blue-200 bg-blue-50/80",
    teal: "border-teal-200 bg-teal-50/80",
    amber: "border-amber-200 bg-amber-50/80",
    emerald: "border-emerald-200 bg-emerald-50/80",
  }
  const variantIcon: Record<string, string> = {
    blue: "text-blue-600",
    teal: "text-teal-600",
    amber: "text-amber-600",
    emerald: "text-emerald-600",
  }

  return (
    <Card
      className={cn(
        "group flex h-full flex-col justify-between overflow-hidden border transition-all duration-300 hover:shadow-lg",
        colorVariant ? variantClasses[colorVariant] : "",
        className,
      )}
    >
      {imageSrc ? (
        <div className="relative h-36 w-full overflow-hidden">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={imageAlt || title}
            fill
            sizes="(min-width: 1024px) 400px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div className="p-5">
          {Icon ? (
            <Icon className={cn("h-6 w-6", colorVariant ? variantIcon[colorVariant] : "text-green-600")} aria-hidden />
          ) : null}
        </div>
      )}

      <div className="space-y-3 px-5 pb-5">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>

      {showCta && (
        <div className="flex items-center justify-between px-5 pb-5 pt-0">
          <Button onClick={open} className="bg-blue-600 text-white hover:bg-blue-700">
            Book Demo
          </Button>
        </div>
      )}
    </Card>
  )
}
