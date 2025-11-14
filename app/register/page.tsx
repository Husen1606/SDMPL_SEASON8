"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import Script from "next/script"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { toast } from "sonner"
import { getRazorpayConfig } from "@/app/actions/razorpay"

const AMOUNT = 300
const MAX_IMAGE_SIZE = 2 * 1024 * 1024 // 2 MB

declare global {
  interface Window {
    Razorpay: any
  }
}

export default function RegisterPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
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
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    if (name === "usn") {
      setFormData((prev) => ({ ...prev, [name]: value.toUpperCase() }))
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image size must be less than 2 MB")
      e.target.value = ""
      setSelectedFile(null)
      setImagePreview(null)
      setFormData((prev) => ({ ...prev, player_image: "" }))
      return
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Please select a valid image file")
      e.target.value = ""
      setSelectedFile(null)
      setImagePreview(null)
      setFormData((prev) => ({ ...prev, player_image: "" }))
      return
    }

    setSelectedFile(file)
    const reader = new FileReader()
    reader.onload = (event) => {
      const previewUrl = event.target?.result as string
      setImagePreview(previewUrl)
    }
    reader.readAsDataURL(file)
    setFormData((prev) => ({ ...prev, player_image: "" }))
  }

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  useEffect(() => {
    if (typeof window !== "undefined" && window.Razorpay) {
      setRazorpayLoaded(true)
    }
  }, [])

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error("Please enter your name")
      return false
    }
    if (formData.name.trim().length < 2) {
      toast.error("Name must be at least 2 characters long")
      return false
    }
    if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) {
      toast.error("Name should only contain letters and spaces")
      return false
    }

    if (!formData.usn.trim()) {
      toast.error("Please enter your USN")
      return false
    }
    const usnPattern = /^[0-9][A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{3}$/i
    if (!usnPattern.test(formData.usn.trim().toUpperCase())) {
      toast.error("Please enter a valid USN format (e.g., 1SD20CS001)")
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
    if (!/^[6-9]/.test(formData.phone.trim())) {
      toast.error("Phone number should start with 6, 7, 8, or 9")
      return false
    }

    if (!selectedFile && !formData.player_image) {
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

  const uploadImage = async (file: File, usn: string): Promise<string> => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("usn", usn)

    const response = await fetch("/api/upload-image", {
      method: "POST",
      body: formData,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error || "Failed to upload image")
    }

    const result = await response.json()
    return result.url
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    if (!razorpayLoaded && typeof window !== "undefined" && !window.Razorpay) {
      toast.error("Payment gateway is loading. Please wait a moment and try again.")
      return
    }

    setLoading(true)

    try {
      let imageUrl = formData.player_image

      // Step 1: Upload image if a new file is selected
      if (selectedFile) {
        setUploadingImage(true)
        try {
          imageUrl = await uploadImage(selectedFile, formData.usn)
          setFormData((prev) => ({ ...prev, player_image: imageUrl }))
          toast.success("Image uploaded successfully")
        } catch (uploadError: any) {
          toast.error(uploadError.message || "Failed to upload image. Please try again.")
          setLoading(false)
          setUploadingImage(false)
          return
        } finally {
          setUploadingImage(false)
        }
      }

      if (!imageUrl) {
        toast.error("Image upload failed. Please try uploading again.")
        setLoading(false)
        return
      }

      const orderResponse = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: AMOUNT }),
      })

      if (!orderResponse.ok) {
        let errorData: any = {}
        const contentType = orderResponse.headers.get("content-type")
        
        try {
          if (contentType && contentType.includes("application/json")) {
            const text = await orderResponse.text()
            if (text) {
              errorData = JSON.parse(text)
            }
          } else {
            const text = await orderResponse.text()
            errorData = { error: text || `HTTP ${orderResponse.status}: ${orderResponse.statusText}` }
          }
        } catch (parseError) {
          errorData = { 
            error: `HTTP ${orderResponse.status}: ${orderResponse.statusText}`,
            details: "Could not parse error response"
          }
        }

        let errorMessage = errorData.error || "Failed to create payment order"
        if (errorData.details) {
          errorMessage += `: ${errorData.details}`
        }

        if (errorData.details?.includes("environment variables") || errorData.details?.includes("not configured")) {
          errorMessage = "Payment gateway is not configured. Please contact administrator."
        }

        throw new Error(errorMessage)
      }

      const orderData = await orderResponse.json()

      const razorpayConfig = await getRazorpayConfig()
      if (!razorpayConfig.key) {
        throw new Error("Razorpay key not configured")
      }

      const options = {
        key: razorpayConfig.key,
        amount: AMOUNT * 100,
        currency: "INR",
        name: "SDMPL Cricket Tournament",
        description: "SDMPL Season 8 Registration",
        order_id: orderData.id,
        handler: async function (response: any) {
          try {
            const verifyResponse = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            })

            if (!verifyResponse.ok) {
              const errorData = await verifyResponse.json().catch(() => ({}))
              throw new Error(errorData.error || "Payment verification failed")
            }

            const verifyData = await verifyResponse.json()

            if (!verifyData.verified) {
              throw new Error("Payment verification failed")
            }

            const saveResponse = await fetch("/api/save-registration", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...formData,
                player_image: imageUrl,
                payment_id: verifyData.payment_id,
                order_id: verifyData.order_id,
              }),
            })

            if (!saveResponse.ok) {
              const errorData = await saveResponse.json().catch(() => ({}))
              throw new Error(errorData.error || "Failed to save registration")
            }

            const saveResult = await saveResponse.json()

            if (saveResult.success) {
              toast.success("Payment successful! Registration completed.")
              router.push(`/success?payment_id=${verifyData.payment_id}`)
            } else {
              throw new Error("Registration was not saved successfully")
            }
          } catch (error: any) {
            toast.error(error.message || "An error occurred after payment. Please contact support.")
            setLoading(false)
          }
        },
        prefill: {
          name: formData.name,
          email: `${formData.usn.toLowerCase()}@sdmpl.com`,
          contact: formData.phone,
        },
        theme: {
          color: "#000000",
        },
        modal: {
          ondismiss: function () {
            toast.info("Payment cancelled")
            setLoading(false)
          },
        },
      }

      const razorpay = new window.Razorpay(options)
      razorpay.on("payment.failed", function (response: any) {
        toast.error(`Payment failed: ${response.error.description || "Unknown error"}`)
        setLoading(false)
      })

      razorpay.open()
    } catch (error: any) {
      let errorMessage = "An error occurred. Please try again."
      
      if (error instanceof TypeError && error.message.includes("fetch")) {
        errorMessage = "Network error: Could not connect to server. Please check your internet connection and try again."
      } else if (error.message) {
        errorMessage = error.message
      }
      
      toast.error(errorMessage)
      setLoading(false)
    }
  }

  const years = ["1", "2", "3", "4"]
  const departments = ["CSE", "ECE", "ME", "CIVIL", "EEE", "AIML", "ISE"]
  const playedBefore = ["Yes", "No"]
  const teams = ["SDM Titans", "Hubli Warriors", "Dharwad Strikers", "Belagavi Royals", "SDM Panthers"]

  return (
    <div className="min-h-screen bg-white">
      <Script
        src="https://checkout.razorpay.com/v1/checkout.js"
        onLoad={() => {
          if (typeof window !== "undefined" && window.Razorpay) {
            setRazorpayLoaded(true)
          }
        }}
      />
      <Navbar />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Card className="border border-gray-300 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-black to-gray-900 text-white rounded-t-lg py-8 px-6">
            <CardTitle className="text-3xl sm:text-4xl font-bold text-center tracking-tight">
              SDMPL Season 8 Registration
            </CardTitle>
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
                    <img 
                      src={imagePreview || "/placeholder.svg"} 
                      alt="Preview" 
                      className="w-full max-w-xs h-auto rounded-lg border border-gray-300 object-cover" 
                    />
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
                    placeholder="e.g., 1SD20CS001"
                    value={formData.usn}
                    onChange={handleInputChange}
                    required
                    className="h-10 border-gray-300 uppercase"
                    maxLength={10}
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
                disabled={loading || uploadingImage}
                className="w-full bg-black hover:bg-gray-900 text-white text-lg font-semibold py-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploadingImage 
                  ? "Uploading image..." 
                  : loading 
                  ? "Processing..." 
                  : `Proceed to Payment (₹${AMOUNT})`}
              </Button>

              <p className="text-sm text-gray-600 text-center">
                By clicking "Proceed to Payment", you agree to our terms and conditions.
              </p>
            </form>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  )
}
