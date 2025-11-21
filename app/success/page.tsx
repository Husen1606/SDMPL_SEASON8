"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
  const [mounted, setMounted] = useState(false)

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
              <h1 className="text-3xl sm:text-4xl font-bold text-black">
                Registration Submitted!
              </h1>
              <p className="text-lg text-gray-600">
                Your registration has been successfully submitted for SDMPL Cricket Tournament 2025.
              </p>
            </div>

            {/* NEW PAYMENT VERIFICATION MESSAGE */}
            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6 space-y-4">
              <p className="text-lg font-semibold text-yellow-800">
                Payment Verification in Progress
              </p>
              <p className="text-gray-700">
                Your payment will be verified shortly. 
                <br />
                Kindly allow a <b>few hours</b> for the verification process to be completed.
              </p>
              <p className="text-gray-700">
                You can check the status at any time using your <b>UTR Number</b>.
              </p>
            </div>

            {/* NEXT STEPS */}
            <div className="bg-white border border-gray-300 rounded-lg p-6 space-y-3 text-left">
              <h3 className="font-semibold text-black mb-4">Next Steps</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">•</span>
                  <span>Your payment will be manually reviewed</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">•</span>
                  <span>You will be notified once your registration is verified</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-black font-bold">•</span>
                  <span>Match schedule & team details will be shared soon</span>
                </li>
              </ul>
            </div>

            {/* ACTION BUTTONS */}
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

              <Link href="/check-status">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-black hover:bg-gray-900 text-white font-semibold"
                >
                  Check Status
                </Button>
              </Link>
            </div>

          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}
