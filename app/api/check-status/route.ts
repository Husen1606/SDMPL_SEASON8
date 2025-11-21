import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function POST(req: Request) {
  try {
    const { utr } = await req.json();

    if (!utr) {
      return NextResponse.json({ error: "UTR is required" }, { status: 400 });
    }

    const supabase = await createClient();

    const { data, error } = await supabase
      .from("registrations")
      .select("name, utr, payment_status")
      .eq("utr", utr)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: "No record found for this UTR" },
        { status: 404 }
      );
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}