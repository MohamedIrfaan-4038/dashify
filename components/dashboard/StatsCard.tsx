"use client";
import { StatCard } from "@/types";

const COLOR_MAP: Record<string, string> = {
  accent: "var(--accent)", accent2: "var(--accent2)", accent3: "var(--accent3)", warning: "var(--warning)",
};

export function StatsCard({ stat, index }: { stat: StatCard; index: number }) {
  const color = COLOR_MAP[stat.color] || "var(--accent)";
  return (
    <div className="p-5 rounded-2xl relative overflow-hidden cursor-pointer animate-fade-up"
      style={{
        background: "var(--surface)", border: "1px solid var(--border-color)",
        animationDelay: `${index * 0.07}s`, transition: "transform 0.2s, border-color 0.2s",
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLElement).style.borderColor = "var(--border-color)"; }}>
      <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full opacity-10 blur-xl pointer-events-none"
        style={{ background: color }} />
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
          style={{ background: `${color}20` }}>{stat.icon}</div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={stat.up
            ? { background: "rgba(74,222,128,0.12)", color: "var(--success)" }
            : { background: "rgba(249,124,106,0.12)", color: "var(--accent2)" }}>
          {stat.up ? "↑" : "↓"} {stat.change}
        </span>
      </div>
      <div className="text-3xl font-bold mb-1" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>{stat.value}</div>
      <div className="text-xs mb-4" style={{ color: "var(--muted)" }}>{stat.title}</div>
      <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--border-color)" }}>
        <div className="h-full rounded-full" style={{ width: `${stat.progress}%`, background: color }} />
      </div>
    </div>
  );
}
