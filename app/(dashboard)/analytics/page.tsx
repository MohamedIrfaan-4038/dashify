"use client";
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { CHART_DATA } from "@/lib/mock-data";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="px-3 py-2 rounded-xl text-xs shadow-xl"
        style={{ background: "var(--surface2)", border: "1px solid var(--border-color)", color: "var(--text)" }}>
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value.toLocaleString()}</p>
        ))}
      </div>
    );
  }
  return null;
};

const METRICS = [
  { label: "Avg. Session", value: "4m 32s", change: "+12%" },
  { label: "Bounce Rate", value: "28.4%", change: "-3.1%" },
  { label: "Conversion", value: "6.8%", change: "+0.9%" },
  { label: "Page Views", value: "142K", change: "+18%" },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map((m, i) => (
          <div key={m.label} className="p-5 rounded-2xl animate-fade-up"
            style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: `${i * 0.07}s` }}>
            <p className="text-xs mb-2" style={{ color: "var(--muted)" }}>{m.label}</p>
            <p className="font-bold text-2xl mb-1" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>{m.value}</p>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(74,222,128,0.12)", color: "var(--success)" }}>{m.change}</span>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-2xl animate-fade-up"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.3s" }}>
        <div className="mb-5">
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Monthly Revenue vs Expenses</h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Full year comparison</p>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={CHART_DATA} barCategoryGap="30%">
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" name="Revenue" fill="#7c6af7" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#f97c6a" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="p-6 rounded-2xl animate-fade-up"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.4s" }}>
        <div className="mb-5">
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>User Growth</h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>New users per month</p>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={CHART_DATA}>
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6af7c8" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6af7c8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "var(--muted)", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="users" name="Users" stroke="#6af7c8" strokeWidth={2.5} fill="url(#colorUsers)" dot={false} activeDot={{ r: 5, fill: "#6af7c8" }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
