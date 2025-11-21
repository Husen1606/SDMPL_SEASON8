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
      payment_screenshot,
      player_role,
      batting_style,
      bowling_style
    } = requestBody

    // Required fields
    const missing = []
    if (!name) missing.push("name")
    if (!usn) missing.push("usn")
    if (!phone) missing.push("phone")
    if (!year) missing.push("year")
    if (!department) missing.push("department")
    if (!previously_played) missing.push("previously_played")
    if (!player_image) missing.push("player_image")
    if (!utr) missing.push("utr")
    if (!payment_screenshot) missing.push("payment_screenshot")
    if (!player_role) missing.push("player_role")

    if (player_role === "Batsman" || player_role === "All Rounder") {
      if (!batting_style) missing.push("batting_style")
    }

    if (player_role === "Bowler" || player_role === "All Rounder") {
      if (!bowling_style) missing.push("bowling_style")
    }

    if (missing.length > 0) {
      return NextResponse.json(
        { error: "Missing required fields", missing },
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
          payment_screenshot,
          player_role,
          batting_style: (player_role === "Batsman" || player_role === "All Rounder") ? batting_style : null,
          bowling_style: (player_role === "Bowler" || player_role === "All Rounder") ? bowling_style : null,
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