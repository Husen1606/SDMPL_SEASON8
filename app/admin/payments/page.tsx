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
  year: string
  department: string
  previously_played: string
  played_for_team: string | null
  player_image: string | null
  utr: string
  created_at: string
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
      const { data, error } = await supabase
        .from("registrations")
        .select("*")
        .order("created_at", { ascending: false })

      if (error) throw error

      setRegistrations(data || [])
      setFilteredRegistrations(data || [])
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  // SEARCH + FILTER
  useEffect(() => {
    let filtered = registrations

    if (searchTerm) {
      filtered = filtered.filter(
        (reg) =>
          reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reg.usn.toLowerCase().includes(searchTerm.toLowerCase()) ||
          reg.phone.includes(searchTerm) ||
          reg.utr.includes(searchTerm)
      )
    }

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const sevenDaysAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

    if (filterType === "today") {
      filtered = filtered.filter((reg) => new Date(reg.created_at) >= today)
    } else if (filterType === "week") {
      filtered = filtered.filter((reg) => new Date(reg.created_at) >= sevenDaysAgo)
    } else if (filterType === "month") {
      filtered = filtered.filter((reg) => new Date(reg.created_at) >= monthStart)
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
        <h1 className="text-3xl font-bold text-black">Registrations (Admin Panel)</h1>
        <p className="text-gray-600 mt-2">All manually paid registrations with UTR verification</p>
      </div>

      {/* SEARCH BAR */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={20} />
          <Input
            type="text"
            placeholder="Search by name, USN, phone, or UTR..."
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
        <div className="text-center py-12 text-gray-600">Loading registrations...</div>
      ) : filteredRegistrations.length === 0 ? (
        <div className="text-center py-12 text-gray-600">No registrations found</div>
      ) : (
        <>
          {/* DESKTOP TABLE */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-black text-white">
                  <th className="border px-4 py-3">Image</th>
                  <th className="border px-4 py-3">Name</th>
                  <th className="border px-4 py-3">USN</th>
                  <th className="border px-4 py-3">Phone</th>
                  <th className="border px-4 py-3">Dept</th>
                  <th className="border px-4 py-3">Year</th>
                  <th className="border px-4 py-3">Previously Played</th>
                  <th className="border px-4 py-3">UTR</th>
                  <th className="border px-4 py-3">Registered On</th>
                </tr>
              </thead>

              <tbody>
                {paginatedRegistrations.map((reg) => (
                  <tr key={reg.id} className="border-b hover:bg-gray-50">
                    <td className="border px-4 py-2">
                      <img
                        src={reg.player_image || "/placeholder.svg"}
                        className="w-16 h-16 rounded object-cover"
                      />
                    </td>
                    <td className="border px-4 py-2">{reg.name}</td>
                    <td className="border px-4 py-2">{reg.usn}</td>
                    <td className="border px-4 py-2">{reg.phone}</td>
                    <td className="border px-4 py-2">{reg.department}</td>
                    <td className="border px-4 py-2">{reg.year}</td>
                    <td className="border px-4 py-2">
                      {reg.previously_played === "Yes"
                        ? `Yes (${reg.played_for_team})`
                        : "No"}
                    </td>
                    <td className="border px-4 py-2 font-mono">{reg.utr}</td>
                    <td className="border px-4 py-2">
                      {new Date(reg.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE VIEW */}
          <div className="sm:hidden space-y-4">
            {paginatedRegistrations.map((reg) => (
              <Card key={reg.id} className="border border-gray-300">
                <CardContent className="pt-6 space-y-3">

                  <img
                    src={reg.player_image || "/placeholder.svg"}
                    className="w-32 h-32 rounded-lg object-cover mx-auto border"
                  />

                  <p><b>Name:</b> {reg.name}</p>
                  <p><b>USN:</b> {reg.usn}</p>
                  <p><b>Phone:</b> {reg.phone}</p>
                  <p><b>Department:</b> {reg.department}</p>
                  <p><b>Year:</b> {reg.year}</p>
                  <p><b>Previously Played:</b> 
                    {reg.previously_played === "Yes"
                      ? `Yes (${reg.played_for_team})`
                      : "No"}
                  </p>
                  <p><b>UTR:</b> {reg.utr}</p>
                  <p><b>Registered:</b> {new Date(reg.created_at).toLocaleString()}</p>

                </CardContent>
              </Card>
            ))}
          </div>

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-6">
              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <ChevronLeft size={20} />
              </Button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <Button
                variant="outline"
                size="icon"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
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