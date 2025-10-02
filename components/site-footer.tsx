import Link from "next/link"
import { Facebook, Instagram, Linkedin } from "lucide-react"
import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 place-items-center text-center">
        <div>
          <div className="mb-3 flex items-center justify-center gap-2">
            <Image src="/images/logo.jpeg" alt="" width={28} height={28} className="h-7 w-7" />
            <Image src="/images/title.jpeg" alt="Liberty Learning" width={180} height={28} className="h-6 w-auto" />
          </div>
          <p className="text-sm text-gray-600">
            Professional, trustworthy, and engaging digital tutoring for kids and adults.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-gray-900">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/programs" className="text-gray-700 hover:text-blue-700">
                Programs
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-700 hover:text-blue-700">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/" className="text-gray-700 hover:text-blue-700">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-gray-900">Follow Us</h3>
          <div className="flex items-center justify-center gap-3">
            <Link
              aria-label="Instagram"
              href="https://example.com/instagram"
              target="_blank"
              className="text-gray-700 hover:text-blue-700"
            >
              <Instagram className="h-5 w-5" />
            </Link>
            <Link
              aria-label="Facebook"
              href="https://example.com/facebook"
              target="_blank"
              className="text-gray-700 hover:text-blue-700"
            >
              <Facebook className="h-5 w-5" />
            </Link>
            <Link
              aria-label="LinkedIn"
              href="https://example.com/linkedin"
              target="_blank"
              className="text-gray-700 hover:text-blue-700"
            >
              <Linkedin className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t py-4">
        <p className="mx-auto max-w-6xl px-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Liberty Learning. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
