"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Do I need a lawyer?",
    a: "No. Our letters are consumer complaint letters, not legal documents. They are firm and professional, referencing relevant Singapore regulations (MAS, CAAS, CASE) where appropriate. For legal proceedings, consult a qualified lawyer.",
  },
  {
    q: "What if the company ignores my letter?",
    a: "Our Pro and Premium plans include escalation letters addressed to CEOs, boards, and regulators like MAS or CASE. Most organisations respond when they see a formal regulatory escalation path.",
  },
  {
    q: "Is my information kept confidential?",
    a: "Yes. All case details are encrypted and never shared with third parties. Your personal information is used solely to draft and deliver your complaint letter.",
  },
  {
    q: "What organisations can you write to?",
    a: "Any organisation in Singapore — banks (DBS, OCBC, UOB, Standard Chartered), telcos (Singtel, StarHub, M1), food delivery (Grab, Foodpanda), airlines, government agencies, insurance companies, and more.",
  },
  {
    q: "How long does it take to get my letter?",
    a: "Basic and Pro letters are delivered within 48 hours of payment. Premium clients receive their first draft within 24 hours.",
  },
  {
    q: "What if I'm not satisfied with the letter?",
    a: "Basic includes 1 free revision, Pro includes 2, Premium includes unlimited revisions. We won't stop until you're confident the letter is exactly right.",
  },
  {
    q: "Can I send the letter myself?",
    a: "Yes — that's the standard process. We write it, you send it. For Premium clients, we also advise you on exactly who to send it to, and what to do next if they don't respond.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block bg-[#0d1b2a]/5 text-[#0d1b2a] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0d1b2a] mb-3">
            Questions? Answered.
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-150 rounded-xl overflow-hidden bg-gray-50"
            >
              <button
                className="w-full text-left px-6 py-4 font-semibold text-[#0d1b2a] flex justify-between items-center hover:bg-white transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span
                  className={`text-xl transition-transform duration-200 flex-shrink-0 ml-4 ${
                    open === i ? "rotate-45 text-[#e63946]" : "text-gray-400"
                  }`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-6 pb-5 pt-1 text-gray-600 text-sm leading-relaxed bg-white border-t border-gray-100">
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
