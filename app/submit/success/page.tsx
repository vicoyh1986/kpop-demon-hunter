import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-16">
        <div className="max-w-lg w-full">
          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
              ✅
            </div>
            <h1 className="text-2xl font-extrabold text-[#0d1b2a] mb-3">
              Payment received — we&apos;re on it!
            </h1>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Thank you for trusting Payback.sg with your complaint. Check your inbox for a
              confirmation email — your letter will be delivered within the timeframe for your plan.
            </p>

            <div className="bg-[#0d1b2a]/5 rounded-xl p-5 mb-8 text-left text-sm text-[#0d1b2a]">
              <strong className="block mb-3 text-base">What happens next?</strong>
              <ol className="space-y-2">
                {[
                  "Our team reviews your case details",
                  "We draft your letter (24–48 hrs depending on plan)",
                  "You receive the letter by email to review",
                  "You send it — we guide you if needed",
                  "They pay. 💰",
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 bg-[#0d1b2a] text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/dashboard"
                className="flex-1 bg-[#0d1b2a] hover:bg-[#1b2d45] text-white font-bold py-3 rounded-xl transition-colors text-center"
              >
                Track My Case
              </Link>
              <Link
                href="/"
                className="flex-1 border-2 border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold py-3 rounded-xl transition-colors text-center"
              >
                Back to Home
              </Link>
            </div>
          </div>

          <p className="text-center text-xs text-gray-400 mt-5">
            Questions? Email <a href="mailto:hello@payback.sg" className="text-[#0d1b2a] hover:underline">hello@payback.sg</a>
          </p>
        </div>
      </main>
    </>
  );
}
