"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { TRAFFIC_DATA } from "@/lib/mock-data";

export function TrafficDonut() {
  return (
    <div className="p-6 rounded-2xl animate-fade-up"
      style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.35s" }}>
      <div className="mb-5">
        <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Traffic Sources</h3>
        <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>This month</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="relative w-28 h-28 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={TRAFFIC_DATA} cx="50%" cy="50%" innerRadius={36} outerRadius={52} paddingAngle={3} dataKey="value" strokeWidth={0}>
                {TRAFFIC_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "var(--surface2)", border: "1px solid var(--border-color)", borderRadius: "10px", color: "var(--text)", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>67%</span>
            <span className="text-xs" style={{ color: "var(--muted)" }}>Organic</span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {TRAFFIC_DATA.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between mb-1">
                <span className="text-xs" style={{ color: "var(--muted)" }}>{item.name}</span>
                <span className="text-xs font-semibold" style={{ color: "var(--text)" }}>{item.value}%</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border-color)" }}>
                <div className="h-full rounded-full" style={{ width: `${item.value}%`, background: item.color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
