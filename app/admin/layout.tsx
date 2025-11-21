"use client"

import type React from "react"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"
import { BarChart3, CreditCard, CheckCircle, Image as ImageIcon, Menu } from "lucide-react"
import AdminLogout from "@/components/admin-logout"
import { createClient } from "@/lib/supabase-server"
import { redirect } from "next/navigation"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const sidebarRef = useRef<HTMLDivElement>(null)

  // Close sidebar when clicking outside ONLY on small screens
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (window.innerWidth >= 768) return // do nothing on large screens
      if (sidebarRef.current && !sidebarRef.current.contains(e.target as Node)) {
        setSidebarOpen(false)
      }
    }

    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [sidebarOpen])

  const handleSidebarLinkClick = () => {
    if (window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* NAVBAR */}
      <nav className="bg-black text-white border-b border-gray-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* Hamburger for small screens only */}
            <button
              className="md:hidden mr-3"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={26} />
            </button>

            {/* Centered Title */}
            <div className="flex-1 text-center font-bold text-xl">
              SDMPL Admin
            </div>

            <AdminLogout />
          </div>
        </div>
      </nav>

      <div className="flex flex-1">

        {/* SIDEBAR */}
        <aside
          ref={sidebarRef}
          className={`
            bg-gray-50 border-r border-gray-300 p-6 w-64 fixed md:static h-full md:h-auto z-40
            transform transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          `}
        >

          <div className="space-y-4">

            <Link
              href="/admin/dashboard"
              onClick={handleSidebarLinkClick}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg"
            >
              <BarChart3 size={20} />
              Dashboard
            </Link>

            <Link
              href="/admin/payments"
              onClick={handleSidebarLinkClick}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg"
            >
              <CreditCard size={20} />
              Payments
            </Link>

            <Link
              href="/admin/update-status"
              onClick={handleSidebarLinkClick}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg"
            >
              <CheckCircle size={20} />
              Update Payment Status
            </Link>

            <Link
              href="/admin/payment-screenshots"
              onClick={handleSidebarLinkClick}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg"
            >
              <ImageIcon size={20} />
              Payment Screenshots
            </Link>

            <Link
              href="/admin/manage-upi"
              onClick={handleSidebarLinkClick}
              className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg"
            >
              <CreditCard size={20} />
              Manage UPI IDs
            </Link>


          </div>

        </aside>

        {/* MAIN CONTENT (push content right on large screens) */}
        <main className="flex-1 overflow-auto md:ml-64">
          {children}
        </main>
      </div>
    </div>
  )
}