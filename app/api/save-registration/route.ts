import { supabase } from "@/lib/supabase"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { 
          error: "Server configuration error: Supabase credentials are missing. Please check your environment variables.",
          details: "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set"
        },
        { status: 500 }
      )
    }

    let requestBody
    try {
      requestBody = await request.json()
    } catch (parseError) {
      return NextResponse.json(
        { 
          error: "Invalid request body",
          details: "Could not parse JSON from request"
        },
        { status: 400 }
      )
    }

    const { name, usn, phone, year, department, previously_played, played_for_team, player_image, payment_id, order_id } = requestBody

    if (!name || !usn || !phone || !year || !department || !previously_played || !player_image) {
      const missingFields = []
      if (!name) missingFields.push("name")
      if (!usn) missingFields.push("usn")
      if (!phone) missingFields.push("phone")
      if (!year) missingFields.push("year")
      if (!department) missingFields.push("department")
      if (!previously_played) missingFields.push("previously_played")
      if (!player_image) missingFields.push("player_image")
      
      return NextResponse.json(
        { 
          error: "Missing required fields",
          missingFields 
        },
        { status: 400 }
      )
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
          payment_id: payment_id || null,
          order_id: order_id || null,
        },
      ])
      .select()

    if (error) {
      return NextResponse.json(
        { 
          error: "Failed to save registration to database",
          details: error.message || "Unknown database error",
          code: error.code,
          hint: error.message?.includes("column") 
            ? "Database schema mismatch. Please run the migration script to add missing columns."
            : error.message?.includes("permission") || error.message?.includes("policy")
            ? "Check your Supabase RLS (Row Level Security) policies. The 'Allow public inserts' policy should be enabled."
            : "Check your Supabase connection and table permissions."
        },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, data })
  } catch (error: any) {
    return NextResponse.json(
      { 
        error: error?.message || "Failed to save registration",
        details: error?.stack || "Unknown error occurred",
        type: error?.constructor?.name || "Unknown"
      },
      { status: 500 }
    )
  }
}
