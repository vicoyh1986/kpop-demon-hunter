"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Complaint {
  id: string;
  target_org: string;
  category: string;
  status: string;
  plan: string;
  created_at: string;
  letter_url: string | null;
  stripe_payment_status: string;
}

const STATUS_CONFIG: Record<string, { color: string; label: string; icon: string }> = {
  received:  { color: "bg-yellow-100 text-yellow-800",  label: "Received",         icon: "📥" },
  drafting:  { color: "bg-blue-100 text-blue-800",      label: "Drafting Letter",  icon: "✍️" },
  review:    { color: "bg-purple-100 text-purple-800",  label: "In Review",        icon: "🔍" },
  delivered: { color: "bg-green-100 text-green-800",    label: "Letter Delivered", icon: "📬" },
  closed:    { color: "bg-gray-100 text-gray-600",      label: "Closed",           icon: "✅" },
};

const PLAN_LABEL: Record<string, string> = {
  basic: "Basic ($29)",
  pro: "Pro ($79)",
  premium: "Premium ($199)",
};

export default function UserDashboard() {
  const [email, setEmail] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("payback_email");
    if (stored) {
      setEmail(stored);
      fetchComplaints(stored);
    }
  }, []);

  const fetchComplaints = async (lookupEmail: string) => {
    setLoading(true);
    setError("");
    try {
      const tokenRes = await fetch("/api/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: lookupEmail }),
      });
      const tokenData = await tokenRes.json();
      if (!tokenRes.ok) throw new Error(tokenData.error ?? "Failed to authenticate");
      if (tokenData.empty) {
        setComplaints([]);
        setLoading(false);
        return;
      }
      const res = await fetch(
        `/api/complaints?email=${encodeURIComponent(lookupEmail)}&token=${tokenData.token}`
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setComplaints(data.complaints);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to load cases");
    } finally {
      setLoading(false);
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) return;
    localStorage.setItem("payback_email", emailInput);
    setEmail(emailInput);
    fetchComplaints(emailInput);
  };

  if (!email) {
    return (
      <div className="max-w-md">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="text-3xl mb-4">🔍</div>
          <h2 className="text-lg font-extrabold text-[#0d1b2a] mb-2">Look up your cases</h2>
          <p className="text-sm text-gray-500 mb-6">
            Enter the email address you used when submitting your complaint.
          </p>
          <form onSubmit={handleLookup} className="space-y-4">
            <input
              type="email"
              required
              placeholder="you@email.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d1b2a]"
            />
            <button
              type="submit"
              className="w-full bg-[#0d1b2a] hover:bg-[#1b2d45] text-white font-bold py-3 rounded-xl transition-colors"
            >
              Find My Cases →
            </button>
          </form>
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">
          Just submitted?{" "}
          <Link href="/submit" className="text-[#0d1b2a] hover:underline">
            Start a new complaint →
          </Link>
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-gray-400">
        <span className="w-5 h-5 border-2 border-gray-200 border-t-[#0d1b2a] rounded-full animate-spin"></span>
        Loading cases…
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-5 py-4">
        ⚠️ {error}
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <div className="text-center py-20 text-gray-400">
        <div className="text-5xl mb-4">📭</div>
        <p className="font-medium">No cases found for <strong className="text-gray-700">{email}</strong>.</p>
        <Link
          href="/submit"
          className="mt-5 inline-block bg-[#e63946] hover:bg-red-600 text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
        >
          Submit your first complaint →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">
          Showing cases for <strong className="text-gray-700">{email}</strong>
        </p>
        <button
          onClick={() => {
            localStorage.removeItem("payback_email");
            setEmail("");
            setComplaints([]);
          }}
          className="text-xs text-[#e63946] hover:underline"
        >
          Change email
        </button>
      </div>

      {complaints.map((c) => {
        const status = STATUS_CONFIG[c.status] ?? { color: "bg-gray-100 text-gray-600", label: c.status, icon: "📋" };
        return (
          <div
            key={c.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 card-hover"
          >
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="font-extrabold text-[#0d1b2a] text-lg">{c.target_org}</span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${status.color}`}>
                  <span>{status.icon}</span>
                  {status.label}
                </span>
                {c.stripe_payment_status !== "paid" && (
                  <span className="text-xs bg-orange-100 text-orange-700 font-bold px-2.5 py-0.5 rounded-full">
                    Awaiting payment
                  </span>
                )}
              </div>
              <div className="text-sm text-gray-500 capitalize">
                {c.category.replace("_", " ")} · {PLAN_LABEL[c.plan] ?? c.plan}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                Submitted{" "}
                {new Date(c.created_at).toLocaleDateString("en-SG", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
            {c.letter_url && (
              <a
                href={c.letter_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors flex-shrink-0"
              >
                📥 Download Letter
              </a>
            )}
          </div>
        );
      })}
    </div>
  );
}
