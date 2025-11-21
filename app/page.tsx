"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"
import { Zap, Trophy, Users, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-black leading-tight">
              SDMPL Cricket
              <br />
              Tournament 2025
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto">
              Join the ultimate cricket championship experience with top teams and premium facilities.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-700 pt-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-black" />
              <span className="text-lg font-medium">Dec 12 - Dec 17, 2025</span>
            </div>
            <div className="hidden sm:block w-px h-6 bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-black" />
              <span className="text-lg font-medium">Rathnavarma Hegde Stadium, SDMCET Dharwad</span>
            </div>
          </div>

          <Link href="/register">
            <Button
              size="lg"
              className="bg-black hover:bg-gray-900 text-white text-lg px-10 py-7 font-semibold rounded-lg transition-all hover:shadow-lg"
            >
              Register Now
            </Button>
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 border-t border-gray-200">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <Card className="border border-gray-300 shadow-none hover:shadow-md transition-shadow">
            <CardHeader>
              <Zap className="w-8 h-8 text-black mb-2" />
              <CardTitle>Entry Fee</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-black">₹100</p>
              <p className="text-gray-600 mt-2">Per Team Registration</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 border-t border-gray-200">
        <Card className="border border-gray-300 shadow-none">
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Tournament Rules</CardTitle>
            <CardDescription className="text-gray-600">Important guidelines for all participants</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-black font-bold mt-1">•</span>
                <span>Registration will close once the 120 spots are filled.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black font-bold mt-1">•</span>
                <span>All matches are limited overs format (10 overs per side)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black font-bold mt-1">•</span>
                <span>Teams must arrive 30 minutes before their scheduled match</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black font-bold mt-1">•</span>
                <span>A photo upload is mandatory for all participants.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black font-bold mt-1">•</span>
                <span>Decisions made by the referee are final and binding</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-black font-bold mt-1">•</span>
                <span>Please note that verification usually takes a few hours. You can check your registration status by clicking on the "Check Status" option in the ☰ hamburger menu.</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}
