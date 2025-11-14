"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createBrowserClient } from "@supabase/ssr"

interface Stats {
  totalRegistrations: number
  totalRevenue: number
  todayRegistrations: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    totalRegistrations: 0,
    totalRevenue: 0,
    todayRegistrations: 0,
  })
  const [loading, setLoading] = useState(true)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch all registrations
        const { data: allRegistrations, error: allError } = await supabase
          .from("registrations")
          .select("*", { count: "exact", head: false })

        if (allError) throw allError

        // Fetch today's registrations
        const today = new Date()
        today.setHours(0, 0, 0, 0)

        const { data: todayRegistrations, error: todayError } = await supabase
          .from("registrations")
          .select("*")
          .gte("created_at", today.toISOString())

        if (todayError) throw todayError

        const totalRegistrations = allRegistrations?.length || 0
        const totalRevenue = (allRegistrations?.length || 0) * 300
        const todayCount = todayRegistrations?.length || 0

        setStats({
          totalRegistrations,
          totalRevenue,
          todayRegistrations: todayCount,
        })
      } catch (error) {
        console.error("Error fetching stats:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const StatCard = ({ title, value, description }: { title: string; value: string; description: string }) => (
    <Card className="border border-gray-300">
      <CardHeader>
        <CardTitle className="text-gray-600">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-black mb-2">{value}</div>
        <p className="text-sm text-gray-600">{description}</p>
      </CardContent>
    </Card>
  )

  return (
    <div className="p-6 md:p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-black">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to SDMPL Cricket Tournament Admin Panel</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total Registrations"
            value={stats.totalRegistrations.toString()}
            description="Total registrations received"
          />
          <StatCard
            title="Total Revenue"
            value={`₹${stats.totalRevenue.toLocaleString()}`}
            description="Total revenue collected"
          />
          <StatCard
            title="Today's Registrations"
            value={stats.todayRegistrations.toString()}
            description="Registrations today"
          />
        </div>
      )}
    </div>
  )
}
