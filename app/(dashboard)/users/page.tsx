"use client";
import { useState, useMemo } from "react";
import { MOCK_USERS } from "@/lib/mock-data";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";

const STATUS_STYLES: Record<string, React.CSSProperties> = {
  Active: { background: "rgba(74,222,128,0.12)", color: "var(--success)" },
  Pending: { background: "rgba(251,191,36,0.12)", color: "var(--warning)" },
  Inactive: { background: "rgba(107,107,128,0.12)", color: "var(--muted)" },
};
const PLAN_STYLES: Record<string, React.CSSProperties> = {
  Enterprise: { background: "rgba(124,106,247,0.12)", color: "var(--accent)" },
  Pro: { background: "rgba(106,247,200,0.12)", color: "var(--accent3)" },
  Starter: { background: "rgba(107,107,128,0.12)", color: "var(--muted)" },
};
const AVATAR_COLORS = ["var(--accent)", "var(--accent2)", "var(--accent3)", "var(--warning)"];
const AVATAR_BG = ["rgba(124,106,247,0.2)", "rgba(249,124,106,0.2)", "rgba(106,247,200,0.2)", "rgba(251,191,36,0.2)"];
const PAGE_SIZE = 8;

export default function UsersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [planFilter, setPlanFilter] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => MOCK_USERS.filter((u) => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || u.status === statusFilter;
    const matchPlan = planFilter === "All" || u.plan === planFilter;
    return matchSearch && matchStatus && matchPlan;
  }), [search, statusFilter, planFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const selectStyle: React.CSSProperties = {
    background: "var(--surface2)", border: "1px solid var(--border-color)",
    color: "var(--text)", borderRadius: "12px", padding: "8px 12px", fontSize: "14px", outline: "none",
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>All Users</h2>
          <p className="text-xs" style={{ color: "var(--muted)" }}>{filtered.length} users found</p>
        </div>
        <button className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
          style={{ background: "linear-gradient(135deg, var(--accent), #9d8cf8)" }}>
          + Invite User
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-2xl flex flex-col sm:flex-row gap-3"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)" }}>
        <div className="flex items-center gap-2 flex-1 px-3 py-2 rounded-xl"
          style={{ background: "var(--surface2)", border: "1px solid var(--border-color)" }}>
          <Search size={14} style={{ color: "var(--muted)" }} />
          <input type="text" placeholder="Search by name or email..." value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="flex-1 text-sm outline-none bg-transparent" style={{ color: "var(--text)" }} />
        </div>
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }} style={selectStyle}>
          {["All", "Active", "Pending", "Inactive"].map((s) => <option key={s} value={s}>{s === "All" ? "All Status" : s}</option>)}
        </select>
        <select value={planFilter} onChange={(e) => { setPlanFilter(e.target.value); setPage(1); }} style={selectStyle}>
          {["All", "Starter", "Pro", "Enterprise"].map((p) => <option key={p} value={p}>{p === "All" ? "All Plans" : p}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-color)" }}>
                {["User", "Plan", "Revenue", "Location", "Joined", "Status"].map((h) => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold uppercase tracking-widest"
                    style={{ color: "var(--muted)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-sm" style={{ color: "var(--muted)" }}>No users found.</td></tr>
              ) : paginated.map((user, i) => (
                <tr key={user.id} className="hover:bg-[var(--surface2)] transition-colors cursor-pointer"
                  style={{ borderTop: i > 0 ? "1px solid var(--border-color)" : "none" }}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: AVATAR_BG[i % 4], color: AVATAR_COLORS[i % 4], fontFamily: "Syne, sans-serif" }}>
                        {user.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{user.name}</p>
                        <p className="text-xs" style={{ color: "var(--muted)" }}>{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={PLAN_STYLES[user.plan]}>{user.plan}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-semibold" style={{ color: "var(--text)" }}>${user.revenue}</span>
                  </td>
                  <td className="px-5 py-3.5"><span className="text-xs" style={{ color: "var(--muted)" }}>{user.location}</span></td>
                  <td className="px-5 py-3.5"><span className="text-xs" style={{ color: "var(--muted)" }}>{user.joined}</span></td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={STATUS_STYLES[user.status]}>{user.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-4"
            style={{ borderTop: "1px solid var(--border-color)" }}>
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length}
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}
                className="w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30"
                style={{ background: "var(--surface2)", color: "var(--text)" }}>
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold"
                  style={page === i + 1
                    ? { background: "var(--accent)", color: "#fff" }
                    : { background: "var(--surface2)", color: "var(--muted)" }}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                className="w-8 h-8 rounded-lg flex items-center justify-center disabled:opacity-30"
                style={{ background: "var(--surface2)", color: "var(--text)" }}>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
