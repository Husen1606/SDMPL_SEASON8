"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { createBrowserClient } from "@supabase/ssr"

interface Registration {
  id: string
  name: string
  phone: string
  utr: string
  payment_screenshot: string | null
}

export default function PaymentScreenshotsPage() {
  const [list, setList] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  useEffect(() => {
    fetchScreenshots()
  }, [])

  const fetchScreenshots = async () => {
    const { data, error } = await supabase
      .from("registrations")
      .select("id, name, phone, utr, payment_screenshot")
      .order("created_at", { ascending: false })

    if (!error && data) {
      setList(data)
    }

    setLoading(false)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">

      <h1 className="text-3xl font-bold text-black mb-6">Payment Screenshots</h1>
      <p className="text-gray-600 mb-8">
        Screenshot uploads from students with their UTR and phone numbers
      </p>

      {loading ? (
        <p className="text-center text-gray-500">Loading screenshots...</p>
      ) : list.length === 0 ? (
        <p className="text-center text-gray-500">No screenshots available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((reg) => (
            <Card key={reg.id} className="border shadow-sm">
              <CardContent className="p-4 space-y-3">

                {/* Details */}
                <div className="space-y-1">
                  <p className="text-lg font-semibold">{reg.name}</p>
                  <p className="text-gray-700"><b>Phone:</b> {reg.phone}</p>
                  <p className="text-gray-700"><b>UTR:</b> {reg.utr || "Not entered"}</p>
                </div>

                {/* Screenshot */}
                {reg.payment_screenshot ? (
                  <img
                    src={reg.payment_screenshot}
                    alt="payment screenshot"
                    className="w-full rounded-lg border object-cover"
                  />
                ) : (
                  <div className="p-6 bg-gray-100 text-gray-400 text-center rounded-lg">
                    No Screenshot
                  </div>
                )}

              </CardContent>
            </Card>
          ))}
        </div>
      )}

    </div>
  )
}
