import { supabase } from "@/lib/supabase"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, usn, phone, year, department, previously_played, played_for_team, player_image, payment_id, order_id } =
      await request.json()

    if (!name || !usn || !phone || !year || !department || !previously_played || !player_image) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const { data, error } = await supabase
      .from("registrations")
      .insert([
        {
          name,
          usn,
          phone,
          year,
          department,
          previously_played,
          played_for_team: previously_played === "Yes" ? played_for_team : null,
          player_image,
          payment_id,
          order_id,
        },
      ])
      .select()

    if (error) {
      console.error("Supabase insert error:", error)
      return NextResponse.json({ error: "Failed to save registration" }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    console.error("Registration save error:", error)
    return NextResponse.json({ error: error.message || "Failed to save registration" }, { status: 500 })
  }
}
