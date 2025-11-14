"use server"

export async function getRazorpayConfig() {
  return {
    key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  }
}
