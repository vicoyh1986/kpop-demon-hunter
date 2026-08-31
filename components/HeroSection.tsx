import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="gradient-hero pt-28 pb-24 px-4 overflow-hidden relative">
      {/* decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#e63946]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#f4a522]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center relative">
        {/* pill badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-sm px-4 py-1.5 rounded-full mb-7 backdrop-blur-sm">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0"></span>
          Singapore&apos;s Complaint Letter Specialists
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight text-white mb-6 tracking-tight">
          They owe you.<br />
          <span className="text-gradient">We make them pay.</span>
        </h1>

        <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed">
          Professional complaint letters for Singapore consumers. Banks, telcos, food delivery,
          airlines — we know the exact words that get refunds, apologies, and compensation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <Link
            href="/submit"
            className="bg-[#e63946] hover:bg-red-600 text-white font-bold text-lg px-9 py-4 rounded-xl transition-all shadow-lg hover:shadow-red-500/30 hover:-translate-y-0.5"
          >
            Start My Complaint — from $29
          </Link>
          <Link
            href="/#results"
            className="border-2 border-white/30 hover:bg-white/10 text-white font-semibold text-lg px-9 py-4 rounded-xl transition-all"
          >
            See Real Results ↓
          </Link>
        </div>

        {/* Stats bar */}
        <div className="inline-flex flex-wrap justify-center gap-10 bg-white/5 border border-white/10 rounded-2xl px-10 py-5 backdrop-blur-sm">
          {[
            { stat: "$50k+", label: "Recovered for clients" },
            { stat: "200+", label: "Successful complaints" },
            { stat: "48hr", label: "Average delivery" },
            { stat: "94%", label: "Success rate" },
          ].map((s) => (
            <div key={s.stat} className="text-center">
              <div className="text-2xl font-extrabold text-white">{s.stat}</div>
              <div className="text-xs text-white/50 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
