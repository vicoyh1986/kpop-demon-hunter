"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Do I need a lawyer?",
    a: "No. Our letters are consumer complaint letters, not legal documents. They are firm, professional, and reference relevant regulations (MAS, CAAS, CASE) where appropriate. For legal proceedings, consult a lawyer.",
  },
  {
    q: "What if the company ignores my letter?",
    a: "Our Pro and Premium plans include escalation letters addressed to CEOs, boards, and regulators like MAS or CASE. Most organisations respond when they see an escalation path.",
  },
  {
    q: "Is my information kept confidential?",
    a: "Yes. All case details are encrypted and never shared with third parties. Your personal information is used solely to draft and deliver your letter.",
  },
  {
    q: "What organisations can you write to?",
    a: "Any organisation operating in Singapore — banks (DBS, OCBC, UOB, etc.), telcos (Singtel, StarHub, M1), food delivery (Grab, Foodpanda), airlines, government agencies, insurance companies, and more.",
  },
  {
    q: "How long does it take to get my letter?",
    a: "Basic and Pro letters are delivered within 48 hours. Premium clients receive their first draft within 24 hours.",
  },
  {
    q: "What if I'm not satisfied with the letter?",
    a: "Basic includes 1 free revision, Pro includes 2, Premium includes unlimited revisions. We want your letter to be exactly right.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-950 mb-3">
            Frequently asked questions
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
              <button
                className="w-full text-left px-6 py-4 font-semibold text-blue-950 flex justify-between items-center hover:bg-gray-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                {faq.q}
                <span className="text-gray-400 text-lg">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
