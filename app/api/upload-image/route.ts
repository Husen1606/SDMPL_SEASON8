import { supabase } from "@/lib/supabase"
import { type NextRequest, NextResponse } from "next/server"

const BUCKET_NAME = "player-images"
const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2 MB

export async function POST(request: NextRequest) {
  try {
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

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      )
    }

    if (!usn) {
      return NextResponse.json(
        { error: "USN is required for file naming" },
        { status: 400 }
      )
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File size exceeds 2 MB limit" },
        { status: 400 }
      )
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "File must be an image" },
        { status: 400 }
      )
    }

    const fileExt = file.name.split(".").pop()
    const timestamp = Date.now()
    const sanitizedUsn = usn.replace(/[^a-zA-Z0-9]/g, "_")
    const fileName = `${sanitizedUsn}_${timestamp}.${fileExt}`

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    const { data, error } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (error) {
      return NextResponse.json(
        { 
          error: "Failed to upload image",
          details: error.message,
          hint: error.message?.includes("Bucket not found")
            ? `Storage bucket "${BUCKET_NAME}" does not exist. Please create it in Supabase Storage settings.`
            : "Check your Supabase Storage configuration and permissions."
        },
        { status: 500 }
      )
    }

    const { data: urlData } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName)

    const publicUrl = urlData.publicUrl

    return NextResponse.json({
      success: true,
      fileName,
      url: publicUrl,
    })
  } catch (error: any) {
    return NextResponse.json(
      { 
        error: error.message || "Failed to upload image",
        details: error.stack
      },
      { status: 500 }
    )
  }
}

