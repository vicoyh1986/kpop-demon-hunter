import Link from "next/link";
import { PLANS } from "@/lib/stripe";

export default function PricingSection() {
  const plans = [
    { key: "basic", ...PLANS.basic, highlight: false },
    { key: "pro", ...PLANS.pro, highlight: true },
    { key: "premium", ...PLANS.premium, highlight: false },
  ];

  return (
    <section id="pricing" className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950 mb-3">
            Transparent pricing
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            No win, no extra fee. Pay once, get your letter. Upgrade if you need
            escalation.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className={`rounded-2xl p-8 border-2 flex flex-col ${
                plan.highlight
                  ? "border-blue-600 bg-blue-950 text-white shadow-xl scale-105"
                  : "border-gray-200 bg-white"
              }`}
            >
              {plan.highlight && (
                <div className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-3">
                  Most Popular
                </div>
              )}
              <div
                className={`text-xl font-bold mb-1 ${
                  plan.highlight ? "text-white" : "text-blue-950"
                }`}
              >
                {plan.name}
              </div>
              <div
                className={`text-4xl font-bold mb-1 ${
                  plan.highlight ? "text-yellow-400" : "text-blue-950"
                }`}
              >
                ${plan.price}
                <span className="text-base font-normal opacity-60"> SGD</span>
              </div>
              <p
                className={`text-sm mb-6 ${
                  plan.highlight ? "text-blue-200" : "text-gray-500"
                }`}
              >
                {plan.description}
              </p>
              <ul className="space-y-2 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span className="text-green-400 mt-0.5">✓</span>
                    <span className={plan.highlight ? "text-white/80" : "text-gray-600"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/submit?plan=${plan.key}`}
                className={`text-center font-bold py-3 px-6 rounded-xl transition-colors ${
                  plan.highlight
                    ? "bg-yellow-400 hover:bg-yellow-300 text-blue-950"
                    : "bg-blue-950 hover:bg-blue-800 text-white"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mt-8">
          Prices in SGD. One-time payment per complaint. Revision credits valid for 60 days.
        </p>
      </div>
    </section>
  );
}
