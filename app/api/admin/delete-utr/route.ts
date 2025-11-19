import { supabase } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { id } = await req.json()

  const { error } = await supabase
    .from("utr_admin")
    .delete()
    .eq("id", id)

  if (error) return NextResponse.json({ success: false, error: error.message })

  return NextResponse.json({ success: true })
}