import type React from "react"
import Link from "next/link"
import { BarChart3, CreditCard, CheckCircle, Image as ImageIcon } from "lucide-react"
import AdminLogout from "@/components/admin-logout"
import { createClient } from "@/lib/supabase-server"
import { redirect } from "next/navigation"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return <>{children}</>
  }

  try {
    const supabase = await createClient()
    const {
      data: { session },
    } = await supabase.auth.getSession()

    if (!session) {
      redirect("/admin/login")
    }
  } catch (error) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <nav className="bg-black text-white border-b border-gray-900 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/admin/dashboard" className="font-bold text-xl">
              SDMPL Admin
            </Link>

            <div className="hidden md:flex gap-6 items-center">
              <Link href="/admin/dashboard" className="text-gray-300 hover:text-white">Dashboard</Link>
              <Link href="/admin/payments" className="text-gray-300 hover:text-white">Payments</Link>
              <Link href="/admin/update-status" className="text-gray-300 hover:text-white">Update Payment Status</Link>
              <Link href="/admin/payment-screenshots" className="text-gray-300 hover:text-white">Payment Screenshots</Link>
            </div>

            <AdminLogout />
          </div>
        </div>
      </nav>

      <div className="flex flex-1">
        <aside className="hidden md:block w-64 bg-gray-50 border-r border-gray-300 p-6">
          <div className="space-y-4">

            <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg">
              <BarChart3 size={20} />
              Dashboard
            </Link>

            <Link href="/admin/payments" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg">
              <CreditCard size={20} />
              Payments
            </Link>

            <Link href="/admin/update-status" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg">
              <CheckCircle size={20} />
              Update Payment Status
            </Link>

            <Link href="/admin/payment-screenshots" className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200 rounded-lg">
              <ImageIcon size={20} />
              Payment Screenshots
            </Link>

          </div>
        </aside>

        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
