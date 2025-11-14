import Razorpay from "razorpay"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { 
          error: "Payment gateway not configured",
          details: "RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must be set in environment variables"
        },
        { status: 500 }
      )
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })

    const { amount } = await request.json()

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Invalid amount", details: "Amount must be greater than 0" },
        { status: 400 }
      )
    }

    const options = {
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    }

    const order = await razorpay.orders.create(options)

    return NextResponse.json(order)
  } catch (error: any) {
    let errorMessage = "Failed to create payment order"
    let errorDetails = error.message || "Unknown error"

    if (error.description) {
      errorDetails = error.description
    }

    if (error.code) {
      errorMessage = `Payment error (${error.code}): ${errorDetails}`
    } else {
      errorMessage = errorDetails
    }

    return NextResponse.json(
      { 
        error: errorMessage,
        details: errorDetails,
        code: error.code || "UNKNOWN_ERROR"
      },
      { status: 500 }
    )
  }
}
