"use client";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CHART_DATA } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-xl text-xs shadow-xl"
        style={{ background: "var(--surface2)", border: "1px solid var(--border-color)", color: "var(--text)" }}>
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: ${p.value.toLocaleString()}</p>
        ))}
      </div>
    );
  }
  return null;
};

export function RevenueChart() {
  const [activeTab, setActiveTab] = useState(0);
  const TABS = ["Monthly", "Weekly", "Daily"];

  return (
    <div className="p-6 rounded-2xl animate-fade-up"
      style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.3s" }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Revenue Overview</h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Monthly performance trends</p>
        </div>
        <div className="flex gap-1 p-1 rounded-lg" style={{ background: "var(--surface2)" }}>
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setActiveTab(i)}
              className="px-3 py-1.5 rounded-md text-xs font-medium transition-all"
              style={activeTab === i ? { background: "var(--surface)", color: "var(--text)" } : { color: "var(--muted)" }}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={CHART_DATA} margin={{ top: 5, right: 5, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c6af7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7c6af7" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97c6a" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f97c6a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#7c6af7" strokeWidth={2.5} fill="url(#colorRevenue)" dot={false} activeDot={{ r: 5, fill: "#7c6af7" }} />
          <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#f97c6a" strokeWidth={2} fill="url(#colorExpenses)" dot={false} activeDot={{ r: 4, fill: "#f97c6a" }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
