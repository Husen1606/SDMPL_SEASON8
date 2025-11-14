"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from "@/components/navbar"
import { toast } from "sonner"
// import { getRazorpayConfig } from "@/app/actions/razorpay"

const AMOUNT = 300
const MAX_IMAGE_SIZE = 2 * 1024 * 1024 // 2 MB

// declare global {
//   interface Window {
//     Razorpay: any
//   }
// }

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    usn: "",
    phone: "",
    year: "",
    department: "",
    previously_played: "",
    played_for_team: "",
    player_image: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image size must be less than 2 MB")
      e.target.value = ""
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const base64String = event.target?.result as string
      setFormData((prev) => ({ ...prev, player_image: base64String }))
      setImagePreview(base64String)
    }
    reader.readAsDataURL(file)
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name")
      return false
    }
    if (!formData.usn.trim()) {
      toast.error("Please enter your USN")
      return false
    }
    if (!formData.phone.trim()) {
      toast.error("Please enter your phone number")
      return false
    }
    if (!/^\d{10}$/.test(formData.phone.trim())) {
      toast.error("Please enter a valid 10-digit phone number")
      return false
    }
    if (!formData.player_image) {
      toast.error("Please upload your player image")
      return false
    }
    if (!formData.year) {
      toast.error("Please select your year")
      return false
    }
    if (!formData.department) {
      toast.error("Please select your department")
      return false
    }
    if (!formData.previously_played) {
      toast.error("Please select if you've played before")
      return false
    }
    if (formData.previously_played === "Yes" && !formData.played_for_team) {
      toast.error("Please select which team you've played for")
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    try {
      // const razorpayConfig = await getRazorpayConfig()
      // const orderResponse = await fetch("/api/create-order", {...})
      // ... Razorpay checkout logic commented out ...

      // Step 1: Directly save registration to Supabase (for testing)
      console.log("[v0] Saving registration to database with data:", formData)
      
      const saveResponse = await fetch("/api/save-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          payment_id: "TEST_" + Date.now(), // Temporary test ID
          order_id: "TEST_ORDER_" + Date.now(), // Temporary test ID
        }),
      })

      if (!saveResponse.ok) {
        const errorData = await saveResponse.json()
        throw new Error(errorData.error || "Failed to save registration")
      }

      const result = await saveResponse.json()
      console.log("[v0] Registration saved successfully:", result)

      toast.success("Registration saved successfully!")

      // Step 2: Redirect to success page with test payment ID
      router.push(`/success?payment_id=TEST_${Date.now()}`)
    } catch (error: any) {
      console.error("[v0] Registration error:", error)
      toast.error(error.message || "An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const years = ["1", "2", "3", "4"]
  const departments = ["CSE", "ECE", "ME", "CIVIL", "EEE", "AIML", "ISE"]
  const playedBefore = ["Yes", "No"]
  const teams = ["SDM Titans", "Hubli Warriors", "Dharwad Strikers", "Belagavi Royals", "SDM Panthers"]

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Card className="border border-gray-300 shadow-lg">
          <CardHeader className="bg-black text-white rounded-t-lg">
            <CardTitle className="text-2xl">SDMPL Season 8 Registration</CardTitle>
            <CardDescription className="text-gray-300">
              Fill in your details to register for SDMPL Cricket Tournament 2025
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                <Label htmlFor="player_image" className="text-base font-medium">
                  Player Image <span className="text-red-600">*</span>
                </Label>
                <p className="text-sm text-gray-600">Upload a clear photo (JPG, PNG, max 2 MB)</p>
                <Input
                  id="player_image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                  className="h-10 border-gray-300"
                />
                {imagePreview && (
                  <div className="mt-4">
                    <img src={imagePreview || "/placeholder.svg"} alt="Preview" className="max-w-xs h-auto rounded-lg border border-gray-300" />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-base font-medium">
                    Full Name <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="h-10 border-gray-300"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="usn" className="text-base font-medium">
                    USN / Student ID <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="usn"
                    name="usn"
                    type="text"
                    placeholder="Enter your USN"
                    value={formData.usn}
                    onChange={handleInputChange}
                    required
                    className="h-10 border-gray-300"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-base font-medium">
                    Phone Number <span className="text-red-600">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="h-10 border-gray-300"
                    maxLength={10}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="year" className="text-base font-medium">
                    Year <span className="text-red-600">*</span>
                  </Label>
                  <Select value={formData.year} onValueChange={(value) => handleSelectChange("year", value)}>
                    <SelectTrigger className="h-10 border-gray-300">
                      <SelectValue placeholder="Select your year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department" className="text-base font-medium">
                    Department <span className="text-red-600">*</span>
                  </Label>
                  <Select
                    value={formData.department}
                    onValueChange={(value) => handleSelectChange("department", value)}
                  >
                    <SelectTrigger className="h-10 border-gray-300">
                      <SelectValue placeholder="Select your department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="previously_played" className="text-base font-medium">
                    Previously Played <span className="text-red-600">*</span>
                  </Label>
                  <Select
                    value={formData.previously_played}
                    onValueChange={(value) => handleSelectChange("previously_played", value)}
                  >
                    <SelectTrigger className="h-10 border-gray-300">
                      <SelectValue placeholder="Select yes or no" />
                    </SelectTrigger>
                    <SelectContent>
                      {playedBefore.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {formData.previously_played === "Yes" && (
                <div className="space-y-2 border-l-4 border-black pl-4 bg-gray-50 p-4 rounded">
                  <Label htmlFor="played_for_team" className="text-base font-medium">
                    Which Team Have You Played For? <span className="text-red-600">*</span>
                  </Label>
                  <Select
                    value={formData.played_for_team}
                    onValueChange={(value) => handleSelectChange("played_for_team", value)}
                  >
                    <SelectTrigger className="h-10 border-gray-300">
                      <SelectValue placeholder="Select a team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((team) => (
                        <SelectItem key={team} value={team}>
                          {team}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="bg-gray-100 border border-gray-300 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-base font-medium text-gray-900">Registration Fee:</span>
                  <span className="text-2xl font-bold text-black">₹{AMOUNT}</span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-black hover:bg-gray-900 text-white text-lg font-semibold py-6 rounded-lg transition-colors"
              >
                {loading ? "Processing..." : `Proceed to Payment (₹${AMOUNT})`}
              </Button>

              <p className="text-sm text-gray-600 text-center">
                By clicking "Proceed to Payment", you agree to our terms and conditions.
              </p>
            </form>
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
