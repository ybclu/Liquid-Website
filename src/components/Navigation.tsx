'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isProductsHovered, setIsProductsHovered] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const products = [
    { name: 'POS', icon: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2' },
    { name: 'Handheld POS', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { name: 'Kiosk', icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { name: 'E-menu', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { name: 'Online Ordering', icon: 'M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    { name: 'Scan to Order', icon: 'M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z' },
    { name: 'Waitlist & Reservation', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { name: 'Central', icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
    { name: 'Loyalty Programs', icon: 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' },
    { name: 'Kitchen Display System', icon: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2' },
  ]

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsProductsHovered(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsProductsHovered(false)
    }, 300) // 300ms delay before closing
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-shark/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-shark">
              Liquid
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-12">
            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href="/products"
                className="text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium"
              >
                Products
              </Link>
              {isProductsHovered && (
                <div className="absolute top-full left-0 mt-2 w-80 glass rounded-xl border-2 border-shark/20 shadow-2xl py-3 z-50 bg-white/95 backdrop-blur-xl">
                  {products.map((product, index) => (
                    <Link
                      key={index}
                      href="/products"
                      className="flex items-center gap-3 px-4 py-3 text-shark hover:bg-scienceBlue/10 hover:text-scienceBlue transition-all duration-200 text-sm group"
                    >
                      <div className="flex-shrink-0 w-6 h-6 text-scienceBlue group-hover:scale-110 transition-transform duration-200">
                        <svg
                          className="w-full h-full"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={product.icon}
                          />
                        </svg>
                      </div>
                      <span className="font-medium">{product.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              href="/#features"
              className="text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium"
            >
              Features
            </Link>
            <Link
              href="/solutions"
              className="text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium"
            >
              Solutions
            </Link>
            <Link
              href="/about"
              className="text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium"
            >
              About Us
            </Link>
            <Link
              href="/get-started"
              className="bg-scienceBlue text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity duration-200 inline-block"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-shark"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-4">
            <div>
              <Link
                href="/products"
                className="block text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium py-2"
                onClick={() => setIsOpen(false)}
              >
                Products
              </Link>
              <div className="pl-4 space-y-2 mt-2">
                {products.map((product, index) => (
                  <Link
                    key={index}
                    href="/products"
                    className="flex items-center gap-2 text-shark/70 hover:text-scienceBlue transition-colors duration-200 text-sm py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex-shrink-0 w-5 h-5 text-scienceBlue">
                      <svg
                        className="w-full h-full"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={product.icon}
                        />
                      </svg>
                    </div>
                    <span>{product.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="/#features"
              className="block text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Features
            </Link>
            <Link
              href="/solutions"
              className="block text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              Solutions
            </Link>
            <Link
              href="/about"
              className="block text-shark hover:text-scienceBlue transition-colors duration-200 text-lg font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/get-started"
              className="w-full bg-scienceBlue text-white px-8 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity duration-200 inline-block text-center"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

