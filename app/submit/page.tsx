import type { Metadata } from "next";
import ComplaintForm from "@/components/ComplaintForm";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Submit Your Complaint — Payback.sg",
  description:
    "Tell us what happened and we'll write a professional complaint letter that gets results.",
};

export default function SubmitPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 pt-24 pb-16 px-4">
        {/* Page header */}
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-block bg-[#e63946]/10 text-[#e63946] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              Step 1 of 3
            </div>
            <h1 className="text-3xl font-extrabold text-[#0d1b2a] mb-2">
              Tell us what happened
            </h1>
            <p className="text-gray-500">
              Fill in the details below — we&apos;ll handle the words that get results.
            </p>
          </div>

          {/* Trust signals */}
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mb-8">
            {["🔒 Encrypted & confidential", "📬 Delivered in 48 hours", "↩️ Revisions included"].map((t) => (
              <span key={t} className="flex items-center gap-1">{t}</span>
            ))}
          </div>

          <ComplaintForm />
        </div>
      </main>
    </>
  );
}
