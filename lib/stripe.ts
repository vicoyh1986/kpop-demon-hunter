import Stripe from "stripe";

export const getStripe = () =>
  new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: "2026-08-26.dahlia",
  });

export const PLANS = {
  basic: {
    name: "Basic",
    price: 29,
    priceId: process.env.STRIPE_PRICE_BASIC ?? "",
    description: "Standard complaint letter + 1 revision",
    features: [
      "Professionally drafted complaint letter",
      "1 free revision",
      "Email delivery within 48 hours",
      "Tone: firm & factual",
    ],
  },
  pro: {
    name: "Pro",
    price: 79,
    priceId: process.env.STRIPE_PRICE_PRO ?? "",
    description: "Escalation pack — letter + follow-up + CEO/regulator path",
    features: [
      "Everything in Basic",
      "Follow-up escalation letter",
      "CEO / regulator escalation guide",
      "2 free revisions",
      "Priority 24-hour delivery",
    ],
  },
  premium: {
    name: "Premium",
    price: 199,
    priceId: process.env.STRIPE_PRICE_PREMIUM ?? "",
    description: "Full handling — we advise every step of the way",
    features: [
      "Everything in Pro",
      "Dedicated case handler",
      "Phone/WhatsApp consultation (30 min)",
      "Unlimited revisions",
      "Next-steps coaching until resolved",
    ],
  },
} as const;

export type PlanKey = keyof typeof PLANS;
