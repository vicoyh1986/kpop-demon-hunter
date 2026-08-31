const orgs = [
  { name: "DBS Bank", emoji: "🏦" },
  { name: "OCBC", emoji: "🏦" },
  { name: "UOB", emoji: "💳" },
  { name: "Singtel", emoji: "📡" },
  { name: "StarHub", emoji: "📡" },
  { name: "Grab", emoji: "🛵" },
  { name: "Scoot", emoji: "✈️" },
  { name: "SIA", emoji: "✈️" },
  { name: "MAS", emoji: "⚖️" },
  { name: "CASE", emoji: "📋" },
];

export default function TrustBar() {
  return (
    <section className="py-10 px-4 bg-white border-y border-gray-100">
      <div className="max-w-5xl mx-auto">
        <p className="text-center text-xs font-bold text-gray-300 uppercase tracking-widest mb-5">
          We&apos;ve written letters to
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          {orgs.map((o) => (
            <div
              key={o.name}
              className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-full px-4 py-1.5 text-sm text-gray-500 font-medium"
            >
              <span>{o.emoji}</span>
              <span>{o.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
