import { supabase } from "@/lib/supabase"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    // Validate env
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { 
          error: "Server configuration error: Supabase credentials missing.",
          details: "Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY."
        },
        { status: 500 }
      )
    }

    // Parse request
    let requestBody
    try {
      requestBody = await request.json()
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request format" },
        { status: 400 }
      )
    }

    const { 
      name, 
      usn, 
      phone, 
      year, 
      department, 
      previously_played, 
      played_for_team, 
      player_image,
      utr,
      payment_screenshot        // ✅ ADDED
    } = requestBody

    // Required fields check
    const missingFields = []
    if (!name) missingFields.push("name")
    if (!usn) missingFields.push("usn")
    if (!phone) missingFields.push("phone")
    if (!year) missingFields.push("year")
    if (!department) missingFields.push("department")
    if (!previously_played) missingFields.push("previously_played")
    if (!player_image) missingFields.push("player_image")
    if (!utr) missingFields.push("utr")
    if (!payment_screenshot) missingFields.push("payment_screenshot") // ✅ ADDED

    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: "Missing required fields", missingFields },
        { status: 400 }
      )
    }

    // Insert into DB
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
          utr,
          payment_screenshot        // ✅ FIXED
        },
      ])
      .select()

    if (error) {
      return NextResponse.json(
        { 
          error: "Failed to save registration",
          details: error.message
        },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })

  } catch (error: any) {
    return NextResponse.json(
      { 
        error: "Unexpected server error",
        details: error.message
      },
      { status: 500 }
    )
  }
}
