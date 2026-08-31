const steps = [
  {
    step: "01",
    icon: "📝",
    title: "Tell us what happened",
    description:
      "Fill in our structured form — who wronged you, what happened, what you want back. Takes 5 minutes.",
  },
  {
    step: "02",
    icon: "💳",
    title: "Pick your plan",
    description:
      "Basic letter from $29. Pro escalation pack from $79. Premium full-handling from $199 SGD.",
  },
  {
    step: "03",
    icon: "✍️",
    title: "We draft your letter",
    description:
      "Our team writes a firm, professional letter using the exact tone and regulatory references that get results.",
  },
  {
    step: "04",
    icon: "📬",
    title: "Send it. Get results.",
    description:
      "Delivered within 48 hours. Send it yourself or let us guide you step-by-step through the follow-up process.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block bg-[#0d1b2a]/5 text-[#0d1b2a] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            How It Works
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2a] mb-3">
            Simple. Fast. Effective.
          </h2>
          <p className="text-gray-500 text-lg">Four steps between you and your money back.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <div key={s.step} className="relative">
              {/* connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent z-0" />
              )}
              <div className="relative bg-gray-50 hover:bg-white rounded-2xl p-6 border border-gray-100 card-hover text-center">
                <div className="w-14 h-14 bg-[#0d1b2a] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md text-2xl">
                  {s.icon}
                </div>
                <div className="text-xs font-bold text-gray-300 mb-1">{s.step}</div>
                <h3 className="font-bold text-[#0d1b2a] text-base mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
