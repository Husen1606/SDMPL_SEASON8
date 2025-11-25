"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import Link from "next/link"
import { Zap, Trophy, Users, Calendar } from "lucide-react"

export default function HomePage() {
  return (
    <div
      className="min-h-screen text-black relative"
      style={{
        backgroundImage: "url('/background.png')",
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        backgroundColor: "#ffffff",
      }}
    >
      <div className="absolute inset-0 bg-white/60"></div>
      <div className="relative z-10">

        <Navbar />

        {/* HERO SECTION */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16 text-center">
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight">
              SDMPL Cricket <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-600">
                Tournament 2025
              </span>
            </h1>

            <p className="text-xl text-gray-700 font-bold tracking-wide max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
              Experience the thrill of competitive cricket. Register now and be part of the biggest sports event of the year!
            </p>


            {/* INFO BADGES */}
            <div className="space-y-4 max-w-md mx-auto pt-4">

              <div className="bg-white rounded-xl p-4 shadow-md border flex items-center justify-center gap-3">
                <Calendar className="w-6 h-6 text-black" />
                <div>
                  <p className="font-semibold">Auction Date</p>
                  <p className="text-sm text-gray-600">Nov 29, 2025</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-md border flex items-center justify-center gap-3">
                <Calendar className="w-6 h-6 text-black" />
                <div>
                  <p className="font-semibold">Tournament</p>
                  <p className="text-sm text-gray-600">Dec 12 – Dec 17, 2025</p>
                </div>
              </div>

              <div className="bg-white rounded-xl p-4 shadow-md border flex items-center justify-center gap-3">
                <Trophy className="w-6 h-6 text-black" />
                <p className="font-semibold">Rathnavarma Hegde Stadium, SDMCET Dharwad</p>
              </div>

            </div>

            <Link href="/register">
              <Button className="mt-5 bg-black hover:bg-gray-900 text-white text-lg px-10 py-7 font-semibold rounded-xl transition-all hover:shadow-2xl">
                Register Now
              </Button>
            </Link>
          </div>
        </section>

        {/* FEATURES */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-t border-gray-300 pt-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            <Card className="border shadow-md rounded-2xl hover:shadow-xl transition-all">
              <CardHeader className="text-center">
                <Zap className="w-10 h-10 text-black mb-3 mx-auto" />
                <CardTitle className="text-xl font-bold">Entry Fee</CardTitle>
              </CardHeader>
              <CardContent className="text-center pb-6">
                <p className="text-4xl font-extrabold text-black">₹120</p>
                <p className="text-gray-600 mt-2">Per Head</p>
              </CardContent>
            </Card>

            <Card className="border shadow-md rounded-2xl hover:shadow-xl transition-all">
              <CardHeader className="text-center">
                <Users className="w-10 h-10 text-black mb-3 mx-auto" />
                <CardTitle className="text-xl font-bold">Our Sponsors</CardTitle>
                <CardDescription>Supported by amazing partners</CardDescription>
              </CardHeader>

              <CardContent className="pb-6">
                <div className="mx-auto text-left w-fit">
                  <ul className="space-y-3 text-gray-800 font-medium">
                    <li>Team Pratibimb</li>
                    <li>Team Antaranga</li>
                    <li>Team Astitva</li>
                    <li>Team D’maniax</li>
                    <li>Team Tashan</li>
                    <li>Team Intensity</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

          </div>
        </section>

        {/* RULES */}
        <section className="border-t border-gray-300 py-14">
          <div className="max-w-5xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6 text-center">Tournament Rules</h2>

            <div className="space-y-5 text-gray-700 text-lg max-w-3xl mx-auto">
              {[
                "Registration closes after 120 spots.",
                "10 overs per side format.",
                "Teams must arrive 30 minutes early.",
                "Player photo upload is mandatory.",
                "Referee decisions are final and binding.",
                "Verification takes a few hours. Check status in the menu.",
                "If any wrong or misleading information is found, the player will be disqualified and no amount will be refunded."
              ].map((rule, i) => {
                const isImportant =
                  rule.includes("disqualified");

                return (
                  <div key={i} className="flex items-start gap-3">
                    <span className="font-bold mt-1">•</span>
                    <span className={isImportant ? "font-bold text-red-600" : ""}>
                      {rule}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  )
}
