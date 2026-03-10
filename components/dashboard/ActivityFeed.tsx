import { ACTIVITY } from "@/lib/mock-data";

export function ActivityFeed() {
  return (
    <div className="p-6 rounded-2xl animate-fade-up"
      style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.45s" }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Recent Activity</h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Last 24 hours</p>
        </div>
        <button className="text-xs font-medium hover:underline" style={{ color: "var(--accent)" }}>View all →</button>
      </div>
      <div>
        {ACTIVITY.map((item) => (
          <div key={item.id} className="flex items-start gap-3 py-3 rounded-lg px-2 -mx-2 cursor-pointer transition-colors"
            style={{ borderBottom: "1px solid var(--border-color)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "var(--surface2)")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
              style={{ background: item.color }}>{item.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate" style={{ color: "var(--text)" }}>{item.title}</p>
              <p className="text-xs mt-0.5 truncate" style={{ color: "var(--muted)" }}>{item.description}</p>
            </div>
            <span className="text-xs flex-shrink-0 mt-0.5" style={{ color: "var(--muted)" }}>{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
