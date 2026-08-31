import Link from "next/link";
import { PLANS } from "@/lib/stripe";

export default function PricingSection() {
  const plans = [
    { key: "basic", ...PLANS.basic, highlight: false, icon: "📄" },
    { key: "pro", ...PLANS.pro, highlight: true, icon: "🚀" },
    { key: "premium", ...PLANS.premium, highlight: false, icon: "👑" },
  ];

  return (
    <section id="pricing" className="py-24 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#e63946]/10 text-[#e63946] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2a] mb-3">
            Transparent pricing. No surprises.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Pay once per complaint. Upgrade anytime if you need to escalate further.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className={`rounded-2xl p-8 flex flex-col relative overflow-hidden ${
                plan.highlight
                  ? "gradient-hero text-white shadow-2xl scale-105 border-0"
                  : "bg-white border-2 border-gray-100 card-hover"
              }`}
            >
              {plan.highlight && (
                <div className="absolute top-4 right-4 bg-[#f4a522] text-[#0d1b2a] text-xs font-extrabold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="text-3xl mb-3">{plan.icon}</div>
              <div
                className={`text-xl font-extrabold mb-1 ${plan.highlight ? "text-white" : "text-[#0d1b2a]"}`}
              >
                {plan.name}
              </div>
              <div className={`mb-1 ${plan.highlight ? "text-white" : "text-[#0d1b2a]"}`}>
                <span className="text-4xl font-extrabold">${plan.price}</span>
                <span className="text-sm opacity-60"> SGD</span>
              </div>
              <p className={`text-sm mb-7 leading-relaxed ${plan.highlight ? "text-white/70" : "text-gray-500"}`}>
                {plan.description}
              </p>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className={`mt-0.5 flex-shrink-0 ${plan.highlight ? "text-[#f4a522]" : "text-green-500"}`}>✓</span>
                    <span className={plan.highlight ? "text-white/80" : "text-gray-600"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/submit?plan=${plan.key}`}
                className={`text-center font-bold py-3.5 px-6 rounded-xl transition-all ${
                  plan.highlight
                    ? "bg-[#f4a522] hover:bg-yellow-400 text-[#0d1b2a] shadow-lg"
                    : "bg-[#0d1b2a] hover:bg-[#1b2d45] text-white"
                }`}
              >
                Get Started →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 grid sm:grid-cols-3 gap-4 text-center text-sm">
          {[
            { icon: "🔒", text: "Secure Stripe payment" },
            { icon: "✉️", text: "Delivered to your inbox" },
            { icon: "↩️", text: "Revisions included" },
          ].map((t) => (
            <div key={t.text} className="flex items-center justify-center gap-2 text-gray-400">
              <span>{t.icon}</span> {t.text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
