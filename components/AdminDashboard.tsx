"use client";

import { useState, useEffect, useCallback } from "react";

interface Complaint {
  id: string;
  submitter_name: string;
  submitter_email: string;
  target_org: string;
  category: string;
  description: string;
  desired_outcome: string;
  desired_amount: number | null;
  tone: string;
  plan: string;
  status: string;
  stripe_payment_status: string;
  letter_url: string | null;
  admin_notes: string | null;
  created_at: string;
}

const STATUSES = ["received", "drafting", "review", "delivered", "closed"];

const STATUS_COLORS: Record<string, string> = {
  received: "bg-yellow-100 text-yellow-800",
  drafting: "bg-blue-100 text-blue-800",
  review: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-600",
};

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Complaint | null>(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [updating, setUpdating] = useState(false);
  const [notes, setNotes] = useState("");
  const [letterUrl, setLetterUrl] = useState("");

  const fetchAll = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/complaints");
    const data = await res.json();
    setComplaints(data.complaints ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(true);
    await fetch(`/api/admin/complaints/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, admin_notes: notes, letter_url: letterUrl }),
    });
    await fetchAll();
    setUpdating(false);
    setSelected(null);
  };

  const filtered =
    filterStatus === "all"
      ? complaints
      : complaints.filter((c) => c.status === filterStatus);

  if (loading) {
    return <div className="text-gray-400 animate-pulse">Loading cases…</div>;
  }

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Queue */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex gap-2 flex-wrap">
          {["all", ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-sm px-3 py-1.5 rounded-lg font-medium transition-colors ${
                filterStatus === s
                  ? "bg-blue-950 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
              {s !== "all" && (
                <span className="ml-1.5 text-xs opacity-60">
                  {complaints.filter((c) => c.status === s).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {filtered.map((c) => (
          <button
            key={c.id}
            onClick={() => {
              setSelected(c);
              setNotes(c.admin_notes ?? "");
              setLetterUrl(c.letter_url ?? "");
            }}
            className={`w-full text-left bg-white rounded-xl border-2 p-5 transition-all hover:shadow-sm ${
              selected?.id === c.id ? "border-blue-500" : "border-gray-100"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-blue-950">{c.target_org}</span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      STATUS_COLORS[c.status] ?? "bg-gray-100"
                    }`}
                  >
                    {c.status}
                  </span>
                  {c.stripe_payment_status !== "paid" && (
                    <span className="text-xs bg-orange-100 text-orange-700 font-semibold px-2 py-0.5 rounded-full">
                      Unpaid
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500">
                  {c.submitter_name} · {c.submitter_email}
                </div>
                <div className="text-xs text-gray-400 mt-1 capitalize">
                  {c.plan} plan · {c.category.replace("_", " ")}
                </div>
              </div>
              <div className="text-xs text-gray-400 flex-shrink-0">
                {new Date(c.created_at).toLocaleDateString("en-SG")}
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2 line-clamp-2">{c.description}</p>
          </button>
        ))}
      </div>

      {/* Detail Panel */}
      {selected && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4 h-fit sticky top-24">
          <h2 className="font-bold text-blue-950 text-lg">{selected.target_org}</h2>
          <div className="text-sm space-y-1.5 text-gray-600">
            <div><strong>Name:</strong> {selected.submitter_name}</div>
            <div><strong>Email:</strong> {selected.submitter_email}</div>
            <div><strong>Outcome:</strong> {selected.desired_outcome}</div>
            {selected.desired_amount && (
              <div><strong>Amount:</strong> ${selected.desired_amount}</div>
            )}
            <div><strong>Tone:</strong> {selected.tone}</div>
            <div><strong>Plan:</strong> {selected.plan}</div>
          </div>
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase mb-1">Description</div>
            <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-3 max-h-32 overflow-y-auto">
              {selected.description}
            </p>
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase block mb-1">
              Letter URL (Google Doc, PDF link)
            </label>
            <input
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://drive.google.com/…"
              value={letterUrl}
              onChange={(e) => setLetterUrl(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase block mb-1">
              Admin Notes
            </label>
            <textarea
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-gray-400 uppercase block mb-1">
              Update Status
            </label>
            <div className="space-y-1.5">
              {STATUSES.map((s) => (
                <button
                  key={s}
                  onClick={() => updateStatus(selected.id, s)}
                  disabled={updating || selected.status === s}
                  className={`w-full text-sm py-2 rounded-lg font-medium transition-colors ${
                    selected.status === s
                      ? "bg-blue-950 text-white"
                      : "bg-gray-50 hover:bg-gray-100 text-gray-700"
                  } disabled:opacity-50`}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
