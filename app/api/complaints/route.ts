import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// GET /api/complaints?email=user@example.com — list complaints for a user
export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");
  if (!email) {
    return NextResponse.json({ error: "email required" }, { status: 400 });
  }

  const db = supabaseAdmin();
  const { data, error } = await db
    .from("complaints")
    .select("id, target_org, category, status, plan, created_at, letter_url, stripe_payment_status")
    .eq("submitter_email", email)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ complaints: data });
}
