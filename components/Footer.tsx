import Link from 'next/link'
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-8">
            <img
              className="h-10"
              src="/logo.png"
              alt="ProxyGo Logo"
            />
            <p className="text-gray-400 text-sm">
              Your trusted partner in proxy solutions and online privacy. We're committed to providing secure and reliable proxy services.
            </p>
            <div className="flex space-x-6">
              <Link href="#" className="text-gray-400 hover:text-[#FF4B2B]">
                <Facebook className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-[#FF4B2B]">
                <Twitter className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-[#FF4B2B]">
                <Instagram className="h-6 w-6" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-[#FF4B2B]">
                <Mail className="h-6 w-6" />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Navigation</h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link href="/" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Legal</h3>
            <ul className="mt-4 space-y-4">
              <li>
                <Link href="/disclaimer" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/cookie-policy" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-base text-gray-400 hover:text-[#FF4B2B]">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-base text-gray-400 text-center">
            © {new Date().getFullYear()} ProxyGo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

