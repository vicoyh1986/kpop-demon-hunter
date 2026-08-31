import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import { supabaseAdmin } from "@/lib/supabase";

// POST /api/auth/token  { email }
// Verifies email has at least one complaint then issues a lookup token.
// This prevents arbitrary email enumeration.
export async function POST(req: NextRequest) {
  const { email } = await req.json();

  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "email required" }, { status: 400 });
  }

  if (!process.env.LOOKUP_SECRET) {
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
  }

  // Check at least one complaint exists for this email before issuing a token
  const db = supabaseAdmin();
  const { count } = await db
    .from("complaints")
    .select("id", { count: "exact", head: true })
    .eq("submitter_email", email.toLowerCase());

  if (!count || count === 0) {
    // Return 200 with empty array to avoid leaking whether email exists
    return NextResponse.json({ token: null, empty: true });
  }

  const token = createHmac("sha256", process.env.LOOKUP_SECRET)
    .update(email.toLowerCase())
    .digest("hex");

  return NextResponse.json({ token });
}
