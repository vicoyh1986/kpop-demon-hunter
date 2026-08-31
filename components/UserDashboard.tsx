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

const STATUS_COLORS: Record<string, string> = {
  received: "bg-yellow-100 text-yellow-800",
  drafting: "bg-blue-100 text-blue-800",
  review: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-600",
};

const STATUS_LABELS: Record<string, string> = {
  received: "Received",
  drafting: "Drafting Letter",
  review: "In Review",
  delivered: "Letter Delivered",
  closed: "Closed",
};

export default function UserDashboard() {
  const [email, setEmail] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("aggrieved_email");
    if (stored) {
      setEmail(stored);
      fetchComplaints(stored);
    }
  }, []);

  const fetchComplaints = async (lookupEmail: string) => {
    setLoading(true);
    setError("");
    try {
      // First, get a signed lookup token from the server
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
    localStorage.setItem("aggrieved_email", emailInput);
    setEmail(emailInput);
    fetchComplaints(emailInput);
  };

  if (!email) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 max-w-md">
        <h2 className="text-lg font-bold text-blue-950 mb-2">Look up your cases</h2>
        <p className="text-sm text-gray-500 mb-5">
          Enter the email address you used when submitting your complaint.
        </p>
        <form onSubmit={handleLookup} className="space-y-4">
          <input
            type="email"
            required
            placeholder="you@email.com"
            value={emailInput}
            onChange={(e) => setEmailInput(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-950 hover:bg-blue-800 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Find My Cases
          </button>
        </form>
      </div>
    );
  }

  if (loading) {
    return <div className="text-gray-500 animate-pulse">Loading cases…</div>;
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-5 py-4">
        {error}
      </div>
    );
  }

  if (complaints.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-3">📭</div>
        <p>No cases found for {email}.</p>
        <Link
          href="/submit"
          className="mt-4 inline-block text-blue-600 hover:underline text-sm"
        >
          Submit your first complaint →
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-400">
        Showing cases for <strong className="text-gray-700">{email}</strong>
        <button
          onClick={() => {
            localStorage.removeItem("aggrieved_email");
            setEmail("");
            setComplaints([]);
          }}
          className="ml-2 text-blue-500 hover:underline"
        >
          Change
        </button>
      </p>
      {complaints.map((c) => (
        <div
          key={c.id}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <span className="font-bold text-blue-950">{c.target_org}</span>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                  STATUS_COLORS[c.status] ?? "bg-gray-100 text-gray-600"
                }`}
              >
                {STATUS_LABELS[c.status] ?? c.status}
              </span>
            </div>
            <div className="text-sm text-gray-500 capitalize">
              {c.category.replace("_", " ")} · {c.plan.charAt(0).toUpperCase() + c.plan.slice(1)} plan
            </div>
            <div className="text-xs text-gray-400 mt-1">
              Submitted {new Date(c.created_at).toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}
            </div>
          </div>
          <div className="flex gap-2">
            {c.letter_url && (
              <a
                href={c.letter_url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              >
                Download Letter
              </a>
            )}
            {c.stripe_payment_status === "pending" && (
              <span className="text-xs text-orange-500 font-semibold self-center">
                Payment pending
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
