const stories = [
  {
    org: "DBS Bank",
    category: "Banking",
    outcome: "$10,000 refunded",
    summary:
      "Our client's savings account was fraudulently debited. Three weeks of calls got nowhere. We wrote directly to the CEO — reimbursement approved within 4 business days.",
    emoji: "🏦",
  },
  {
    org: "UOB",
    category: "Banking",
    outcome: "$2,500 compensation",
    summary:
      "Mis-sold investment product with undisclosed fees. Our escalation letter to MAS CC'd the board, resulting in a full fee reversal and compensation.",
    emoji: "💳",
  },
  {
    org: "Grab",
    category: "Food Delivery",
    outcome: "$5 + policy change",
    summary:
      "Persistent overcharging and unresponsive support. Our complaint to CASE and Grab leadership resulted in a refund and a formal apology from their VP of Operations.",
    emoji: "🛵",
  },
  {
    org: "Scoot Airlines",
    category: "Airline",
    outcome: "$450 flight voucher",
    summary:
      "Flight cancelled without adequate notice. Our formal complaint citing CAAS guidelines got the full amount back as travel credits within 2 weeks.",
    emoji: "✈️",
  },
];

export default function SuccessStories() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950 mb-3">
            Real results. Real money back.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            All cases anonymised. These are real outcomes our letters have achieved.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((s) => (
            <div
              key={s.org}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="text-3xl mb-3">{s.emoji}</div>
              <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                {s.category}
              </div>
              <div className="font-bold text-blue-950 text-lg mb-1">{s.org}</div>
              <div className="text-green-600 font-bold text-xl mb-3">{s.outcome}</div>
              <p className="text-gray-500 text-sm leading-relaxed">{s.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
