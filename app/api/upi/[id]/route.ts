import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase-server"

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()

    const { id } = await params

    if (!id) {
      return NextResponse.json({ error: "ID missing" }, { status: 400 })
    }

    const { error } = await supabase.from("settings").delete().eq("id", id)

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

