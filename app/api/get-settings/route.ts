import { createClient } from "@/lib/supabase-server";

export async function GET() {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("settings")
      .select("upi_id")
      .order("updated_at", { ascending: false }); // latest first

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ upi_ids: data || [] }, { status: 200 });
  } catch (err: any) {
    return Response.json({ error: err.message }, { status: 500 });
  }
}
