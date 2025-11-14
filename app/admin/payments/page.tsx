"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { createBrowserClient } from "@supabase/ssr"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"

interface Registration {
  id: string
  name: string
  usn: string
  phone: string
  team_name: string
  role: string
  payment_id: string
  order_id: string
  created_at: string
  year: string
  department: string
  previously_played: string
  played_for_team: string
}

export default function PaymentsPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [filteredRegistrations, setFilteredRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  useEffect(() => {
    fetchRegistrations()
  }, [])

  const fetchRegistrations = async () => {
    try {
      const { data, error } = await supabase.from("registrations").select("*").order("created_at", { ascending: false })

      if (error) throw error

      setRegistrations(data || [])
      setFilteredRegistrations(data || [])
    } catch (error) {
      console.error("Error fetching registrations:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let filtered = registrations

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (reg) =>
          reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reg.usn.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reg.team_name.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Date filter
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    if (filterType === "today") {
      filtered = filtered.filter((reg) => {
        const regDate = new Date(reg.created_at)
        return regDate >= today
      })
    } else if (filterType === "week") {
      filtered = filtered.filter((reg) => {
        const regDate = new Date(reg.created_at)
        return regDate >= sevenDaysAgo
      })
    } else if (filterType === "month") {
      filtered = filtered.filter((reg) => {
        const regDate = new Date(reg.created_at)
        return regDate >= monthStart
      })
    }

    setFilteredRegistrations(filtered)
    setCurrentPage(1)
  }, [searchTerm, filterType, registrations])

  const totalPages = Math.ceil(filteredRegistrations.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedRegistrations = filteredRegistrations.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div className="p-6 md:p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black">Payments & Registrations</h1>
        <p className="text-gray-600 mt-2">View all tournament registrations and payment details</p>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search by name, USN, or team..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 h-10 border-gray-300"
          />
        </div>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-900"
        >
          <option value="all">All Time</option>
          <option value="today">Today</option>
          <option value="week">Last 7 Days</option>
          <option value="month">This Month</option>
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading registrations...</p>
        </div>
      ) : filteredRegistrations.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600">No registrations found</p>
        </div>
      ) : (
        <>
          {/* Desktop Table View */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-black text-white">
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">Name</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">USN</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">Phone</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">Team</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">Payment ID</th>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {paginatedRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-gray-50 border-b border-gray-300">
                    <td className="border border-gray-300 px-4 py-3 text-sm">{reg.name}</td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">{reg.usn}</td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">{reg.phone}</td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">{reg.team_name}</td>
                    <td className="border border-gray-300 px-4 py-3 text-sm font-mono text-xs">{reg.payment_id}</td>
                    <td className="border border-gray-300 px-4 py-3 text-sm">
                      {new Date(reg.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="sm:hidden space-y-4">
            {paginatedRegistrations.map((reg) => (
              <Card key={reg.id} className="border border-gray-300">
                <CardContent className="pt-6 space-y-3">
                  <div>
                    <p className="text-sm text-gray-600">Name</p>
                    <p className="font-semibold text-gray-900">{reg.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">USN</p>
                    <p className="font-semibold text-gray-900">{reg.usn}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-semibold text-gray-900">{reg.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Team</p>
                    <p className="font-semibold text-gray-900">{reg.team_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Payment ID</p>
                    <p className="font-mono text-xs text-gray-900 break-all">{reg.payment_id}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Date</p>
                    <p className="font-semibold text-gray-900">{new Date(reg.created_at).toLocaleDateString()}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
                className="border-gray-300"
              >
                <ChevronLeft size={20} />
              </Button>

              <span className="text-gray-700">
                Page {currentPage} of {totalPages}
              </span>

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className="border-gray-300"
              >
                <ChevronRight size={20} />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
