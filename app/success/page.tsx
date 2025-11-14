"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const [mounted, setMounted] = useState(false)

  const paymentId = searchParams.get("payment_id") || "N/A"

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-24 flex items-center justify-center">
        <Card className="border border-gray-300 shadow-lg w-full">
          <CardContent className="pt-12 pb-12 text-center space-y-8">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </div>

            {/* Success Message */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold text-black">Registration Successful!</h1>
              <p className="text-lg text-gray-600">
                You have been successfully registered for SDMPL Cricket Tournament 2025
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-300 rounded-lg p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Payment ID</p>
                <p className="text-lg font-mono font-bold text-black break-all">{paymentId}</p>
              </div>
              <div className="text-sm text-gray-600">
                <p>Please save this payment ID for your records</p>
              </div>
            </div>

            {/* Confirmation Details */}
            <div className="bg-white border border-gray-300 rounded-lg p-6 space-y-3 text-left">
              <h3 className="font-semibold text-black mb-4">What's Next?</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">✓</span>
                  <span>You will receive a confirmation email shortly</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">✓</span>
                  <span>Your team will be added to the tournament draw</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">✓</span>
                  <span>Match schedules will be shared 2 days before the tournament</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">✓</span>
                  <span>Arrive 30 minutes before your scheduled match</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-gray-300 text-black hover:bg-gray-100 bg-transparent"
                >
                  Back to Home
                </Button>
              </Link>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-black hover:bg-gray-900 text-white font-semibold"
                onClick={() => window.print()}
              >
                Print Confirmation
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="bg-black text-white py-8 mt-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 SDMPL Cricket Tournament. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
