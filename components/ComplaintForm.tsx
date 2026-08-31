"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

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
  { value: "bank", label: "Bank / Financial" },
  { value: "telco", label: "Telco / Internet" },
  { value: "food_delivery", label: "Food Delivery" },
  { value: "airline", label: "Airline / Travel" },
  { value: "government", label: "Government Agency" },
  { value: "insurance", label: "Insurance" },
  { value: "ecommerce", label: "E-Commerce" },
  { value: "other", label: "Other" },
];

const OUTCOMES = [
  { value: "refund", label: "Full refund" },
  { value: "partial_refund", label: "Partial refund" },
  { value: "compensation", label: "Financial compensation" },
  { value: "apology", label: "Formal apology" },
  { value: "investigation", label: "Investigation / Accountability" },
  { value: "other", label: "Other" },
];

const TONES = [
  { value: "firm", label: "Firm", desc: "Direct and no-nonsense" },
  { value: "formal", label: "Formal", desc: "Professional and measured" },
  { value: "escalatory", label: "Escalatory", desc: "Raises the stakes, references regulators" },
];

const PLANS = [
  { value: "basic", label: "Basic — $29", desc: "Standard letter + 1 revision" },
  { value: "pro", label: "Pro — $79", desc: "Escalation pack + follow-up letter" },
  { value: "premium", label: "Premium — $199", desc: "Full handling + consultation" },
];

function ComplaintFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultPlan = searchParams.get("plan") ?? "basic";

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
    "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {([1, 2, 3] as const).map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                step >= s
                  ? "bg-blue-950 text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`h-0.5 flex-1 ${
                  step > s ? "bg-blue-950" : "bg-gray-100"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-blue-950">Your Details</h2>
          <div>
            <label className={labelClass}>Full Name</label>
            <input
              className={inputClass}
              placeholder="Your name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Email Address</label>
            <input
              type="email"
              className={inputClass}
              placeholder="you@email.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Who are you complaining to?</label>
            <input
              className={inputClass}
              placeholder="e.g. DBS Bank, Grab, SingTel"
              value={form.targetOrg}
              onChange={(e) => set("targetOrg", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Category</label>
            <select
              className={inputClass}
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Incident Date (approximate)</label>
            <input
              type="date"
              className={inputClass}
              value={form.incidentDate}
              onChange={(e) => set("incidentDate", e.target.value)}
            />
          </div>
          <button
            onClick={() => {
              if (!form.name || !form.email || !form.targetOrg || !form.category) {
                setError("Please fill in all required fields.");
                return;
              }
              setError("");
              setStep(2);
            }}
            className="w-full bg-blue-950 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Next →
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-blue-950">What Happened</h2>
          <div>
            <label className={labelClass}>
              Describe what happened
              <span className="text-gray-400 font-normal ml-1">(be specific)</span>
            </label>
            <textarea
              className={`${inputClass} min-h-[140px] resize-y`}
              placeholder="e.g. On 1 January 2025, I noticed an unauthorised debit of $500 from my DBS account. I called customer service three times and was told to wait 14 business days. It has now been 2 months with no resolution."
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>What outcome do you want?</label>
            <select
              className={inputClass}
              value={form.desiredOutcome}
              onChange={(e) => set("desiredOutcome", e.target.value)}
            >
              <option value="">Select desired outcome</option>
              {OUTCOMES.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          {(form.desiredOutcome === "refund" ||
            form.desiredOutcome === "partial_refund" ||
            form.desiredOutcome === "compensation") && (
            <div>
              <label className={labelClass}>
                Amount (SGD)
                <span className="text-gray-400 font-normal ml-1">(if applicable)</span>
              </label>
              <input
                type="number"
                className={inputClass}
                placeholder="e.g. 500"
                value={form.desiredAmount}
                onChange={(e) => set("desiredAmount", e.target.value)}
              />
            </div>
          )}
          <div>
            <label className={labelClass}>Tone of letter</label>
            <div className="grid grid-cols-3 gap-3">
              {TONES.map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => set("tone", t.value)}
                  className={`p-3 rounded-xl border-2 text-left transition-colors ${
                    form.tone === t.value
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="font-semibold text-sm text-blue-950">{t.label}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{t.desc}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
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
              className="flex-1 bg-blue-950 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-blue-950">Choose Your Plan</h2>
          <div className="space-y-3">
            {PLANS.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => set("plan", p.value)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-colors ${
                  form.plan === p.value
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="font-bold text-blue-950">{p.label}</div>
                <div className="text-sm text-gray-500 mt-0.5">{p.desc}</div>
              </button>
            ))}
          </div>

          <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1">
            <div className="font-semibold text-blue-950 mb-2">Summary</div>
            <div className="flex justify-between text-gray-600">
              <span>Complaining to</span>
              <span className="font-medium">{form.targetOrg}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Desired outcome</span>
              <span className="font-medium capitalize">
                {form.desiredOutcome.replace("_", " ")}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tone</span>
              <span className="font-medium capitalize">{form.tone}</span>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-xl transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 bg-red-500 hover:bg-red-600 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors"
            >
              {loading ? "Redirecting…" : "Pay & Submit →"}
            </button>
          </div>
          <p className="text-center text-xs text-gray-400">
            Secure payment via Stripe. Your card details are never stored.
          </p>
        </div>
      )}

      {error && step !== 3 && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">
          {error}
        </div>
      )}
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
