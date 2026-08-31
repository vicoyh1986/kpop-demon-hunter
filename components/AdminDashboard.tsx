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

const STATUS_CONFIG: Record<string, { color: string; dot: string }> = {
  received:  { color: "bg-yellow-100 text-yellow-800", dot: "bg-yellow-400" },
  drafting:  { color: "bg-blue-100 text-blue-800",     dot: "bg-blue-400" },
  review:    { color: "bg-purple-100 text-purple-800", dot: "bg-purple-400" },
  delivered: { color: "bg-green-100 text-green-800",   dot: "bg-green-400" },
  closed:    { color: "bg-gray-100 text-gray-600",     dot: "bg-gray-400" },
};

const PLAN_BADGE: Record<string, string> = {
  basic:   "bg-gray-100 text-gray-600",
  pro:     "bg-blue-100 text-blue-700",
  premium: "bg-[#f4a522]/20 text-[#b36f00]",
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

  useEffect(() => { fetchAll(); }, [fetchAll]);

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

  // Summary counts
  const counts = STATUSES.reduce((acc, s) => {
    acc[s] = complaints.filter((c) => c.status === s).length;
    return acc;
  }, {} as Record<string, number>);

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-gray-400">
        <span className="w-5 h-5 border-2 border-gray-200 border-t-[#0d1b2a] rounded-full animate-spin"></span>
        Loading queue…
      </div>
    );
  }

  return (
    <div>
      {/* Summary strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {STATUSES.map((s) => (
          <div key={s} className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
            <div className="text-2xl font-extrabold text-[#0d1b2a]">{counts[s] ?? 0}</div>
            <div className="text-xs text-gray-400 capitalize mt-0.5">{s}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Queue */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filter buttons */}
          <div className="flex gap-2 flex-wrap">
            {["all", ...STATUSES].map((s) => (
              <button
                key={s}
                onClick={() => setFilterStatus(s)}
                className={`text-sm px-3.5 py-1.5 rounded-lg font-medium transition-colors capitalize ${
                  filterStatus === s
                    ? "bg-[#0d1b2a] text-white"
                    : "bg-white border border-gray-200 text-gray-500 hover:border-gray-300"
                }`}
              >
                {s === "all" ? `All (${complaints.length})` : `${s} (${counts[s] ?? 0})`}
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">No cases in this status.</div>
          )}

          {filtered.map((c) => {
            const sc = STATUS_CONFIG[c.status];
            return (
              <button
                key={c.id}
                onClick={() => {
                  setSelected(c);
                  setNotes(c.admin_notes ?? "");
                  setLetterUrl(c.letter_url ?? "");
                }}
                className={`w-full text-left bg-white rounded-xl border-2 p-5 transition-all hover:shadow-sm ${
                  selected?.id === c.id ? "border-[#0d1b2a]" : "border-gray-100"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-extrabold text-[#0d1b2a]">{c.target_org}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${sc?.color ?? "bg-gray-100 text-gray-600"}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${sc?.dot}`}></span>
                        {c.status}
                      </span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full capitalize ${PLAN_BADGE[c.plan] ?? "bg-gray-100"}`}>
                        {c.plan}
                      </span>
                      {c.stripe_payment_status !== "paid" && (
                        <span className="text-xs bg-orange-100 text-orange-700 font-bold px-2 py-0.5 rounded-full">
                          Unpaid
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-500 truncate">
                      {c.submitter_name} · {c.submitter_email}
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 flex-shrink-0">
                    {new Date(c.created_at).toLocaleDateString("en-SG")}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                  {c.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        {selected && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-4 h-fit sticky top-24">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-extrabold text-[#0d1b2a] text-lg">{selected.target_org}</h2>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-300 hover:text-gray-500 text-xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {[
                ["Name", selected.submitter_name],
                ["Email", selected.submitter_email],
                ["Outcome", selected.desired_outcome],
                ["Amount", selected.desired_amount ? `$${selected.desired_amount}` : "—"],
                ["Tone", selected.tone],
                ["Plan", selected.plan],
              ].map(([k, v]) => (
                <div key={k} className="bg-gray-50 rounded-lg px-3 py-2">
                  <div className="text-gray-400 mb-0.5">{k}</div>
                  <div className="font-medium text-[#0d1b2a] capitalize break-all">{v}</div>
                </div>
              ))}
            </div>

            <div>
              <div className="text-xs font-bold text-gray-400 uppercase mb-1.5">Description</div>
              <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-3 max-h-36 overflow-y-auto">
                {selected.description}
              </p>
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                Letter URL (Google Doc / PDF)
              </label>
              <input
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0d1b2a]"
                placeholder="https://drive.google.com/…"
                value={letterUrl}
                onChange={(e) => setLetterUrl(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-400 uppercase block mb-1.5">
                Admin Notes
              </label>
              <textarea
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[#0d1b2a]"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div>
              <div className="text-xs font-bold text-gray-400 uppercase mb-1.5">Update Status</div>
              <div className="space-y-1.5">
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selected.id, s)}
                    disabled={updating || selected.status === s}
                    className={`w-full text-sm py-2.5 rounded-xl font-medium transition-all capitalize disabled:cursor-default ${
                      selected.status === s
                        ? "bg-[#0d1b2a] text-white"
                        : "bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-[#0d1b2a]"
                    } disabled:opacity-70`}
                  >
                    {updating && selected.status !== s ? "Saving…" : s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
