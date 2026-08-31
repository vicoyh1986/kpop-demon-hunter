const stories = [
  {
    org: "DBS Bank",
    category: "Banking",
    outcome: "$10,000 refunded",
    tag: "🏆 Biggest win",
    summary:
      "Fraudulent account debits ignored by 3 weeks of calls. Our CEO-addressed letter got full reimbursement in 4 business days.",
    emoji: "🏦",
    color: "from-blue-50 to-blue-100/50",
    border: "border-blue-200",
    outcomeColor: "text-blue-700",
  },
  {
    org: "UOB",
    category: "Banking",
    outcome: "$2,500 compensation",
    tag: null,
    summary:
      "Mis-sold investment product with hidden fees. Our MAS-CC'd escalation letter secured full fee reversal plus compensation.",
    emoji: "💳",
    color: "from-emerald-50 to-emerald-100/50",
    border: "border-emerald-200",
    outcomeColor: "text-emerald-700",
  },
  {
    org: "Grab",
    category: "Food Delivery",
    outcome: "Refund + apology",
    tag: null,
    summary:
      "Months of ignored support tickets. Our formal CASE-CC'd letter got a VP-level apology and full GrabPay reversal.",
    emoji: "🛵",
    color: "from-green-50 to-green-100/50",
    border: "border-green-200",
    outcomeColor: "text-green-700",
  },
  {
    org: "Scoot Airlines",
    category: "Airline",
    outcome: "$450 flight voucher",
    tag: null,
    summary:
      "Flight cancelled, no compensation offered. Our CAAS-referencing letter secured full travel credits within 2 weeks.",
    emoji: "✈️",
    color: "from-orange-50 to-orange-100/50",
    border: "border-orange-200",
    outcomeColor: "text-orange-700",
  },
];

export default function SuccessStories() {
  return (
    <section id="results" className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block bg-[#e63946]/10 text-[#e63946] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Real Results
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2a] mb-3">
            We&apos;ve made them pay. Repeatedly.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            All cases are anonymised. These are real outcomes our letters have achieved for Singapore consumers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stories.map((s) => (
            <div
              key={s.org}
              className={`bg-gradient-to-br ${s.color} rounded-2xl p-6 border ${s.border} card-hover relative overflow-hidden`}
            >
              {s.tag && (
                <div className="absolute top-3 right-3 bg-[#f4a522] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {s.tag}
                </div>
              )}
              <div className="text-3xl mb-3">{s.emoji}</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">
                {s.category}
              </div>
              <div className="font-extrabold text-[#0d1b2a] text-lg mb-1">{s.org}</div>
              <div className={`font-extrabold text-xl mb-3 ${s.outcomeColor}`}>{s.outcome}</div>
              <p className="text-gray-600 text-sm leading-relaxed">{s.summary}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-400 text-sm">
            Results vary by case. All figures approximate and anonymised.
          </p>
        </div>
      </div>
    </section>
  );
}
