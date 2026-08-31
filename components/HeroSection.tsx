import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="pt-28 pb-20 px-4 bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 text-white/80 text-sm px-4 py-1.5 rounded-full mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Singapore&apos;s #1 Complaint Letter Service
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          We wrote to a bank CEO<br className="hidden sm:block" />
          and got{" "}
          <span className="text-yellow-400">$10,000 back.</span>
          <br className="hidden sm:block" />
          We can do it for you.
        </h1>
        <p className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10">
          Professionally written complaint letters for Singapore consumers. Banks,
          telcos, food delivery, airlines, government agencies — we know exactly
          what words get results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/submit"
            className="bg-red-500 hover:bg-red-600 text-white font-bold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg"
          >
            Start My Complaint — from $29
          </Link>
          <Link
            href="/#how-it-works"
            className="border border-white/30 hover:bg-white/10 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-colors"
          >
            See How It Works
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-white/60">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">$50k+</div>
            <div>recovered for clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">200+</div>
            <div>successful complaints</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">48hr</div>
            <div>average delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
}
