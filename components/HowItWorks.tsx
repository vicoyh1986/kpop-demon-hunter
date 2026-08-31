const steps = [
  {
    step: "01",
    title: "Submit your complaint",
    description:
      "Fill in our structured form — who wronged you, what happened, and what you want. Takes 5 minutes.",
  },
  {
    step: "02",
    title: "Choose your plan",
    description:
      "Basic letter from $29. Pro escalation pack from $79. Premium full-handling from $199.",
  },
  {
    step: "03",
    title: "We draft your letter",
    description:
      "Our team crafts a firm, professional letter using language that gets read — and acted on.",
  },
  {
    step: "04",
    title: "You send it. They respond.",
    description:
      "We deliver your letter within 48 hours. Send it yourself, or we guide you every step.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950 mb-3">
            How it works
          </h2>
          <p className="text-gray-500 text-lg">Simple. Fast. Effective.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-14 h-14 bg-blue-950 text-white font-bold text-lg rounded-full flex items-center justify-center mx-auto mb-4">
                {s.step}
              </div>
              <h3 className="font-bold text-blue-950 text-lg mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
