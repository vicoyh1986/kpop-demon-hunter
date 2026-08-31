import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";
import { sendConfirmationEmail } from "@/lib/resend";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const complaintId = session.metadata?.complaint_id;
    const plan = session.metadata?.plan ?? "";
    const name = session.metadata?.submitter_name ?? "";

    if (complaintId) {
      const db = supabaseAdmin();
      await db
        .from("complaints")
        .update({ stripe_payment_status: "paid" })
        .eq("id", complaintId);

      // Send confirmation email
      if (session.customer_email) {
        await sendConfirmationEmail(
          session.customer_email,
          name,
          complaintId,
          plan.charAt(0).toUpperCase() + plan.slice(1)
        );
      }
    }
  }

  return NextResponse.json({ received: true });
}
