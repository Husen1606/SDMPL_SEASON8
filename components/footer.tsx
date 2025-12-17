"use client"

import Link from "next/link"
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 rounded-lg overflow-hidden flex items-center justify-center group-hover:scale-110 transition-transform">
                <Image
                  src="/logo.png"
                  alt="SDMPL Logo"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-bold text-white">SDMPL Season 8</span>
                <span className="text-xs text-gray-400 block">Cricket Tournament</span>
              </div>
            </Link>

            <p className="text-gray-400 text-sm">
              Join the ultimate cricket championship experience with top teams and premium facilities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/register" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Register
                </Link>
              </li>
              <li>
                <Link href="/success" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Registration Status
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Organizers</h3>

            <ul className="space-y-4 text-gray-300">

              {/* Sammed */}
              <li className="flex items-center gap-3">
                <span className="font-medium text-white">Sammed Shiraguppi</span>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a
                    href="tel:+919876543210"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    +91 9980177959
                  </a>
                </div>
              </li>

              {/* Tarun */}
              <li className="flex items-center gap-3">
                <span className="font-medium text-white">Tarun Doddamani</span>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a
                    href="tel:+919876543210"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    +91 9686108430
                  </a>
                </div>
              </li>

              {/* Location */}
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/place/Ratnavarma+Hegde+Stadium+SDMCET/"
                  className="text-gray-400 hover:text-white transition-colors text-sm leading-relaxed"
                >
                  SDM College of Engineering and Technology, Dharwad, Karnataka, India
                </a>
              </li>

            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/sdmpl_official_/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} SDMPL Cricket Tournament. All rights reserved.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-2 text-sm text-gray-400">
              <span>Developed by</span>
              <a
                href="https://github.com/ANANTNAG01K"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="font-medium">ANANTNAG01K</span>
              </a>
              <a
                href="https://github.com/Husen1606"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                <span className="font-medium">Husen1606</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}


