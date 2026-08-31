const testimonials = [
  {
    quote: "I called DBS 6 times and got nowhere. Payback.sg wrote one letter — full refund in 4 days. Worth every cent.",
    author: "Rachel T.",
    context: "DBS banking fraud",
    stars: 5,
  },
  {
    quote: "Was sceptical at first but the letter was so well-written and professional. OCBC finally responded properly.",
    author: "James L.",
    context: "OCBC fee dispute",
    stars: 5,
  },
  {
    quote: "Grab ignored me for 3 months. One letter later, I got a full GrabPay refund and an apology from their VP.",
    author: "Mei Lin C.",
    context: "Grab overcharge",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-4 gradient-hero">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
            Don&apos;t take our word for it
          </h2>
          <p className="text-white/60 text-lg">Real clients. Real results.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm"
            >
              <div className="text-[#f4a522] text-lg mb-3">{"★".repeat(t.stars)}</div>
              <p className="text-white/85 text-sm leading-relaxed mb-5 italic">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <div className="font-bold text-white text-sm">{t.author}</div>
                <div className="text-white/40 text-xs">{t.context}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <p className="text-white/60 text-sm mb-5">Ready to get your money back?</p>
          <a
            href="/submit"
            className="inline-block bg-[#e63946] hover:bg-red-500 text-white font-bold text-lg px-10 py-4 rounded-xl shadow-lg hover:shadow-red-500/30 transition-all hover:-translate-y-0.5"
          >
            Start My Complaint — from $29
          </a>
        </div>
      </div>
    </section>
  );
}
