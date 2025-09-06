'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="bg-white shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="w-full py-6 flex items-center justify-between border-b border-orange-500 lg:border-none">
          <div className="flex items-center">
            <Link href="/">
              <Image src="/logo.png" alt="ProxyGo.site Logo" width={150} height={50} />
            </Link>
            <div className="hidden ml-10 space-x-8 lg:block">
              <button onClick={() => scrollToSection('home')} className="text-base font-medium text-gray-500 hover:text-orange-500">
                Home
              </button>
              <button onClick={() => scrollToSection('about')} className="text-base font-medium text-gray-500 hover:text-orange-500">
                About Us
              </button>
              <button onClick={() => scrollToSection('buy-proxy')} className="text-base font-medium text-gray-500 hover:text-orange-500">
                Buy Proxy
              </button>
            </div>
          </div>
          <div className="ml-10 space-x-4">
            <button
              onClick={() => scrollToSection('buy-proxy')}
              className="inline-block bg-gradient-to-r from-[#FF4B2B] to-[#FF7F50] py-2 px-4 border border-transparent rounded-md text-base font-medium text-white hover:opacity-90 transition-opacity"
            >
              Buy Proxy
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

