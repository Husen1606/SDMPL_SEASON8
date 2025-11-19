import { supabase } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  try {
    const { admin_utr } = await req.json()

    if (!admin_utr || admin_utr.length !== 12)
      return NextResponse.json({ success: false, error: "Invalid UTR" })

    // check in registrations table
    const { data: reg } = await supabase
      .from("registrations")
      .select("*")
      .eq("utr", admin_utr)
      .single()

    let status = "no_match"

    if (reg) {
      // update registration status
      await supabase
        .from("registrations")
        .update({ payment_status: "success" })
        .eq("utr", admin_utr)

      status = "match"
    }

    // save into utr_admin table
    await supabase.from("utr_admin").insert({
      admin_utr,
      status,
    })

    return NextResponse.json({ success: true, status })
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message })
  }
}
