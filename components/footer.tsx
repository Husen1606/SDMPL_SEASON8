"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="font-bold text-black text-xl">🏏</span>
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
            <h3 className="text-white font-semibold mb-4 text-lg">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                <a href="mailto:info@sdmpl.com" className="text-gray-400 hover:text-white transition-colors text-sm">
                  info@sdmpl.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-400 hover:text-white transition-colors text-sm">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                <span >
                  <a
                    href="https://www.google.com/maps/place/Ratnavarma+Hegde+Stadium+SDMCET/@15.4277048,75.0134328,834m/data=!3m2!1e3!4b1!4m14!1m7!3m6!1s0x3bb8d3af944f9535:0x649f38a9917af82c!2sCricket+Practice+Nets+SDMCET!8m2!3d15.4269252!4d75.0143407!16s%2Fg%2F11sslkh2l4!3m5!1s0x3bb8d25f823cffb7:0x2342fc9172131ef9!8m2!3d15.4277021!4d75.014804!16s%2Fg%2F11h0v9xt4?entry=ttu"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    SDM College of Engineering and Technology, Dharwad, Karnataka, India
                  </a>
                </span>

              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-lg">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center hover:bg-gray-800 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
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


