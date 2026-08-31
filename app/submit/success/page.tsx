import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4 pt-16">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-10 text-center">
          <div className="text-5xl mb-5">✅</div>
          <h1 className="text-2xl font-bold text-blue-950 mb-3">
            Payment received — we&apos;re on it!
          </h1>
          <p className="text-gray-500 mb-6 leading-relaxed">
            Thank you for trusting us with your complaint. You&apos;ll receive a
            confirmation email shortly, and your letter will be delivered within
            the timeframe for your plan.
          </p>
          <div className="bg-blue-50 rounded-xl p-4 mb-6 text-sm text-blue-900">
            <strong>What happens next?</strong>
            <ol className="mt-2 space-y-1 text-left list-decimal list-inside">
              <li>Our team reviews your case details</li>
              <li>We draft your letter (usually within 24–48 hrs)</li>
              <li>You receive the letter via email to review</li>
              <li>You send it — or we guide you</li>
            </ol>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/dashboard"
              className="flex-1 bg-blue-950 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              View My Cases
            </Link>
            <Link
              href="/"
              className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
