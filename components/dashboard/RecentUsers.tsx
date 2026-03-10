import { MOCK_USERS } from "@/lib/mock-data";

const STATUS_STYLES: Record<string, React.CSSProperties> = {
  Active: { background: "rgba(74,222,128,0.12)", color: "var(--success)" },
  Pending: { background: "rgba(251,191,36,0.12)", color: "var(--warning)" },
  Inactive: { background: "rgba(107,107,128,0.12)", color: "var(--muted)" },
};
const AVATAR_COLORS = ["var(--accent)", "var(--accent2)", "var(--accent3)", "var(--warning)"];
const AVATAR_BG = ["rgba(124,106,247,0.2)", "rgba(249,124,106,0.2)", "rgba(106,247,200,0.2)", "rgba(251,191,36,0.2)"];

export function RecentUsers() {
  return (
    <div className="p-6 rounded-2xl animate-fade-up"
      style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.4s" }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Recent Users</h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>Latest signups</p>
        </div>
        <button className="text-xs font-medium hover:underline" style={{ color: "var(--accent)" }}>View all →</button>
      </div>
      <table className="w-full">
        <thead>
          <tr>
            {["User", "Plan", "Revenue", "Status"].map((h) => (
              <th key={h} className="text-left pb-3 text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--muted)" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {MOCK_USERS.slice(0, 5).map((user, i) => (
            <tr key={user.id} className="hover:bg-[var(--surface2)] transition-colors cursor-pointer"
              style={{ borderTop: "1px solid var(--border-color)" }}>
              <td className="py-3 pr-2">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ fontFamily: "Syne, sans-serif", background: AVATAR_BG[i % 4], color: AVATAR_COLORS[i % 4] }}>
                    {user.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{user.name}</p>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>{user.email}</p>
                  </div>
                </div>
              </td>
              <td className="py-3 pr-2"><span className="text-xs" style={{ color: "var(--muted)" }}>{user.plan}</span></td>
              <td className="py-3 pr-2"><span className="text-sm font-semibold" style={{ color: "var(--text)" }}>${user.revenue}</span></td>
              <td className="py-3">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={STATUS_STYLES[user.status]}>{user.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
