import { supabase } from "@/lib/supabase"
import { NextRequest, NextResponse } from "next/server"

const BUCKET_NAME = "payment-screenshots"
const MAX_FILE_SIZE = 1 * 1024 * 1024 // 1 MB

export async function POST(request: NextRequest) {
  try {
    // 🔍 Check env variables (same as player-image upload route)
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json(
        { 
          error: "Server configuration error: Supabase credentials are missing",
          details: "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set"
        },
        { status: 500 }
      )
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const usn = formData.get("usn") as string

    if (!file)
      return NextResponse.json({ error: "No file provided" }, { status: 400 })

    if (!usn)
      return NextResponse.json({ error: "USN is required" }, { status: 400 })

    if (file.size > MAX_FILE_SIZE)
      return NextResponse.json(
        { error: "Screenshot exceeds 1 MB size limit" },
        { status: 400 }
      )

    if (!file.type.startsWith("image/"))
      return NextResponse.json(
        { error: "File must be an image" },
        { status: 400 }
      )

    const ext = file.name.split(".").pop()
    const timestamp = Date.now()
    const sanitizedUsn = usn.replace(/[^a-zA-Z0-9]/g, "_")
    const fileName = `${sanitizedUsn}_ss_${timestamp}.${ext}`

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer())

    // Upload
    const { error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      return NextResponse.json(
        { 
          error: "Failed to upload screenshot",
          details: error.message,
          hint: error.message?.includes("Bucket")
            ? `Bucket "${BUCKET_NAME}" does not exist. Please create it in Supabase Storage.`
            : "Check Supabase storage permissions."
        },
        { status: 500 }
      )
    }

    // Generate public URL
    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName)

    return NextResponse.json({
      success: true,
      fileName,
      url: urlData.publicUrl,
    })
    
  } catch (err: any) {
    return NextResponse.json(
      {
        error: err?.message || "Upload failed",
        details: err?.stack
      },
      { status: 500 }
    )
  }
}