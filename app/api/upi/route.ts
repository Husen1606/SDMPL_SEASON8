import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

export async function GET() {
  const supabase = await createClient()

  const { data, error } = await supabase.from("settings").select("*")
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  return NextResponse.json({ data })
}

export async function POST(req: Request) {
  const supabase = await createClient()
  const { upi_id } = await req.json()

  const { error } = await supabase.from("settings").insert({ upi_id })
  if (error) return NextResponse.json({ error: error.message }, { status: 400 })

  return NextResponse.json({ success: true })
}
