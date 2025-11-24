"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"
import Image from "next/image";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-black text-white border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
              <Image
                src="/logo.png"
                alt="SDMPL Logo"
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <div>
              <span className="text-lg font-bold text-white group-hover:text-gray-300 transition-colors">
                SDMPL
              </span>
              <span className="text-xs text-gray-400 block">Cricket Tournament</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">

            <Link
              href="/"
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              Home
            </Link>

            <Link
              href="/register"
              className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
            >
              Register
            </Link>

            {/* ⭐ Highlighted Check Status */}
            <Link
              href="/check-status"
              className="bg-white text-black px-4 py-2 rounded-md font-semibold text-sm shadow hover:bg-gray-200 transition-all"
            >
              Check Status
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4">
            <div className="flex flex-col gap-4">

              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                Home
              </Link>

              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-400 hover:text-white transition-colors text-sm font-medium"
              >
                Register
              </Link>

              {/* ⭐ Mobile Highlighted Button */}
              <Link
                href="/check-status"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 bg-white text-black font-semibold rounded-md shadow text-center"
              >
                Check Status
              </Link>

            </div>
          </div>
        )}
      </div>
    </nav>
  )
}