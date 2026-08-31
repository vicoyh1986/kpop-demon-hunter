import { NextRequest, NextResponse } from "next/server";
import { getStripe, PLANS, PlanKey } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      targetOrg,
      category,
      incidentDate,
      description,
      desiredOutcome,
      desiredAmount,
      tone,
      plan,
    } = body;

    if (!name || !email || !targetOrg || !category || !description || !desiredOutcome || !plan) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!(plan in PLANS)) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const planConfig = PLANS[plan as PlanKey];

    // Save complaint to Supabase (pending payment)
    const db = supabaseAdmin();
    const { data: complaint, error: dbError } = await db
      .from("complaints")
      .insert({
        submitter_name: name,
        submitter_email: email,
        target_org: targetOrg,
        category,
        incident_date: incidentDate || null,
        description,
        desired_outcome: desiredOutcome,
        desired_amount: desiredAmount ? parseFloat(desiredAmount) : null,
        tone,
        plan,
        status: "received",
        stripe_payment_status: "pending",
      })
      .select("id")
      .single();

    if (dbError) {
      console.error("DB error:", dbError);
      return NextResponse.json({ error: "Failed to save complaint" }, { status: 500 });
    }

    // Create Stripe checkout session
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://aggrieved.sg";
    const session = await getStripe().checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price: planConfig.priceId,
          quantity: 1,
        },
      ],
      customer_email: email,
      metadata: {
        complaint_id: complaint.id,
        plan,
        submitter_name: name,
      },
      success_url: `${baseUrl}/submit/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/submit?plan=${plan}`,
    });

    // Save stripe session id
    await db
      .from("complaints")
      .update({ stripe_session_id: session.id })
      .eq("id", complaint.id);

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Checkout error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
