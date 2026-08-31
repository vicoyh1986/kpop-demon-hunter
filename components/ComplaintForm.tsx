"use client";

import { useState, useCallback, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

type Step = 1 | 2 | 3;

interface FormData {
  name: string;
  email: string;
  targetOrg: string;
  category: string;
  incidentDate: string;
  description: string;
  desiredOutcome: string;
  desiredAmount: string;
  tone: string;
  plan: string;
}

const CATEGORIES = [
  { value: "bank", label: "🏦  Bank / Financial" },
  { value: "telco", label: "📡  Telco / Internet" },
  { value: "food_delivery", label: "🛵  Food Delivery" },
  { value: "airline", label: "✈️  Airline / Travel" },
  { value: "government", label: "🏛️  Government Agency" },
  { value: "insurance", label: "🛡️  Insurance" },
  { value: "ecommerce", label: "📦  E-Commerce" },
  { value: "other", label: "📋  Other" },
];

const OUTCOMES = [
  { value: "refund", label: "💵  Full refund" },
  { value: "partial_refund", label: "💰  Partial refund" },
  { value: "compensation", label: "🎁  Financial compensation" },
  { value: "apology", label: "📬  Formal apology" },
  { value: "investigation", label: "🔍  Investigation / Accountability" },
  { value: "other", label: "📋  Other" },
];

const TONES = [
  { value: "firm", label: "Firm", desc: "Direct & no-nonsense" },
  { value: "formal", label: "Formal", desc: "Professional & measured" },
  { value: "escalatory", label: "Escalatory", desc: "References regulators / board" },
];

const PLANS = [
  {
    value: "basic",
    label: "Basic",
    price: "$29",
    desc: "Standard complaint letter + 1 revision",
    icon: "📄",
  },
  {
    value: "pro",
    label: "Pro",
    price: "$79",
    desc: "Escalation pack: letter + follow-up + CEO path",
    icon: "🚀",
    popular: true,
  },
  {
    value: "premium",
    label: "Premium",
    price: "$199",
    desc: "Full handling + 30-min consultation + unlimited revisions",
    icon: "👑",
  },
];

const STEP_LABELS = ["Your Details", "What Happened", "Choose Plan"];

function ComplaintFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultPlan = searchParams.get("plan") ?? "pro";

  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    targetOrg: "",
    category: "",
    incidentDate: "",
    description: "",
    desiredOutcome: "",
    desiredAmount: "",
    tone: "firm",
    plan: defaultPlan,
  });

  const set = useCallback(
    (field: keyof FormData, value: string) =>
      setForm((prev) => ({ ...prev, [field]: value })),
    []
  );

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong");
      router.push(data.url);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d1b2a] bg-white placeholder-gray-400 transition-shadow";
  const labelClass = "block text-sm font-semibold text-[#0d1b2a] mb-1.5";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Step progress bar */}
      <div className="border-b border-gray-100 px-8 py-5">
        <div className="flex items-center gap-0">
          {([1, 2, 3] as const).map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex items-center gap-2 flex-shrink-0">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step > s
                      ? "bg-green-500 text-white"
                      : step === s
                      ? "bg-[#0d1b2a] text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {step > s ? "✓" : s}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block ${
                    step >= s ? "text-[#0d1b2a]" : "text-gray-400"
                  }`}
                >
                  {STEP_LABELS[i]}
                </span>
              </div>
              {i < 2 && (
                <div className={`h-0.5 flex-1 mx-3 ${step > s ? "bg-green-500" : "bg-gray-100"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="p-8">
        {/* ── Step 1 ── */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-[#0d1b2a]">Your Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input
                  className={inputClass}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                />
              </div>
              <div>
                <label className={labelClass}>Email Address *</label>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="you@email.com"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>Who are you complaining to? *</label>
              <input
                className={inputClass}
                placeholder="e.g. DBS Bank, Grab, SingTel, NTUC FairPrice"
                value={form.targetOrg}
                onChange={(e) => set("targetOrg", e.target.value)}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Category *</label>
                <select
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                >
                  <option value="">Select a category…</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>Incident Date (approx.)</label>
                <input
                  type="date"
                  className={inputClass}
                  value={form.incidentDate}
                  onChange={(e) => set("incidentDate", e.target.value)}
                />
              </div>
            </div>
            {error && <ErrorBox message={error} />}
            <button
              onClick={() => {
                if (!form.name || !form.email || !form.targetOrg || !form.category) {
                  setError("Please fill in all required fields.");
                  return;
                }
                setError("");
                setStep(2);
              }}
              className="w-full bg-[#0d1b2a] hover:bg-[#1b2d45] text-white font-bold py-3.5 rounded-xl transition-colors"
            >
              Next: What Happened →
            </button>
          </div>
        )}

        {/* ── Step 2 ── */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-[#0d1b2a]">What Happened</h2>
            <div>
              <label className={labelClass}>
                Describe what happened *
                <span className="text-gray-400 font-normal ml-1">(be specific — dates, amounts, names help)</span>
              </label>
              <textarea
                className={`${inputClass} min-h-[140px] resize-y leading-relaxed`}
                placeholder={`e.g. On 1 Jan 2025, I noticed an unauthorised debit of $500 from my DBS savings account. I called customer service three times over 6 weeks and was told to wait. The money has still not been returned.`}
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>What outcome do you want? *</label>
                <select
                  className={inputClass}
                  value={form.desiredOutcome}
                  onChange={(e) => set("desiredOutcome", e.target.value)}
                >
                  <option value="">Select…</option>
                  {OUTCOMES.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
              {["refund", "partial_refund", "compensation"].includes(form.desiredOutcome) && (
                <div>
                  <label className={labelClass}>Amount (SGD)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">$</span>
                    <input
                      type="number"
                      className={`${inputClass} pl-7`}
                      placeholder="e.g. 500"
                      value={form.desiredAmount}
                      onChange={(e) => set("desiredAmount", e.target.value)}
                    />
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className={labelClass}>Tone of letter</label>
              <div className="grid grid-cols-3 gap-3">
                {TONES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => set("tone", t.value)}
                    className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                      form.tone === t.value
                        ? "border-[#0d1b2a] bg-[#0d1b2a]/5"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="font-bold text-sm text-[#0d1b2a]">{t.label}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            {error && <ErrorBox message={error} />}
            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border-2 border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold py-3 rounded-xl transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={() => {
                  if (!form.description || !form.desiredOutcome) {
                    setError("Please fill in all required fields.");
                    return;
                  }
                  setError("");
                  setStep(3);
                }}
                className="flex-1 bg-[#0d1b2a] hover:bg-[#1b2d45] text-white font-bold py-3 rounded-xl transition-colors"
              >
                Next: Choose Plan →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3 ── */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-[#0d1b2a]">Choose Your Plan</h2>
            <div className="space-y-3">
              {PLANS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => set("plan", p.value)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${
                    form.plan === p.value
                      ? "border-[#0d1b2a] bg-[#0d1b2a]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <span className="text-2xl flex-shrink-0">{p.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#0d1b2a]">{p.label}</span>
                      {p.popular && (
                        <span className="bg-[#f4a522] text-[#0d1b2a] text-xs font-bold px-2 py-0.5 rounded-full">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">{p.desc}</div>
                  </div>
                  <span className="font-extrabold text-[#0d1b2a] flex-shrink-0">{p.price}</span>
                </button>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-xl p-4 space-y-1.5 text-sm border border-gray-100">
              <div className="font-bold text-[#0d1b2a] mb-2">Your complaint summary</div>
              {[
                ["Complaining to", form.targetOrg],
                ["Desired outcome", form.desiredOutcome.replace("_", " ")],
                ["Tone", form.tone],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between text-gray-500">
                  <span>{k}</span>
                  <span className="font-medium text-[#0d1b2a] capitalize">{v}</span>
                </div>
              ))}
            </div>

            {error && <ErrorBox message={error} />}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border-2 border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold py-3 rounded-xl transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-[#e63946] hover:bg-red-600 disabled:opacity-60 text-white font-extrabold py-3 rounded-xl transition-all shadow-md hover:shadow-red-500/30"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Redirecting…
                  </span>
                ) : (
                  "Pay Securely & Submit →"
                )}
              </button>
            </div>
            <p className="text-center text-xs text-gray-400">
              🔒 Secure payment via Stripe · Your card is never stored
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function ErrorBox({ message }: { message: string }) {
  return (
    <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3 flex items-start gap-2">
      <span>⚠️</span>
      <span>{message}</span>
    </div>
  );
}

export default function ComplaintForm() {
  return (
    <Suspense>
      <ComplaintFormInner />
    </Suspense>
  );
}
