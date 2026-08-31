import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";
import { createHmac, timingSafeEqual } from "crypto";

function signEmail(email: string): string {
  const secret = process.env.LOOKUP_SECRET!;
  return createHmac("sha256", secret).update(email.toLowerCase()).digest("hex");
}

// GET /api/complaints?email=user@example.com&token=<hmac>
// The token must be HMAC-SHA256(LOOKUP_SECRET, email)
// This prevents arbitrary email enumeration without full auth setup.
export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get("email");
  const token = req.nextUrl.searchParams.get("token");

  if (!email || !token) {
    return NextResponse.json({ error: "email and token required" }, { status: 400 });
  }

  if (!process.env.LOOKUP_SECRET) {
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
  }

  const expected = signEmail(email);
  try {
    const tokenBuf = Buffer.from(token, "hex");
    const expectedBuf = Buffer.from(expected, "hex");
    if (tokenBuf.length !== expectedBuf.length || !timingSafeEqual(tokenBuf, expectedBuf)) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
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
