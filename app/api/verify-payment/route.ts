import Razorpay from "razorpay"
import { type NextRequest, NextResponse } from "next/server"

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
})

export async function POST(request: NextRequest) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await request.json()

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: "Missing payment verification data" },
        { status: 400 }
      )
    }

    const crypto = require("crypto")
    const text = `${razorpay_order_id}|${razorpay_payment_id}`
    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!)
      .update(text)
      .digest("hex")

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Invalid payment signature", verified: false },
        { status: 400 }
      )
    }

    try {
      const payment = await razorpay.payments.fetch(razorpay_payment_id)
      
      if (payment.status === "captured" || payment.status === "authorized") {
        return NextResponse.json({
          verified: true,
          payment_id: razorpay_payment_id,
          order_id: razorpay_order_id,
          amount: typeof payment.amount === "number" ? payment.amount / 100 : 0,
        })
      } else {
        return NextResponse.json(
          { error: "Payment not completed", verified: false, status: payment.status },
          { status: 400 }
        )
      }
    } catch (error: any) {
      return NextResponse.json(
        { error: "Failed to verify payment", details: error.message },
        { status: 500 }
      )
    }
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to verify payment" },
      { status: 500 }
    )
  }
}
