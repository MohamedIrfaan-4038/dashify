"use client";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  Settings,
  Bell,
  Package,
  LogOut,
  Zap,
} from "lucide-react";

const NAV = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Users", href: "/users", icon: Users, badge: "12" },
  { label: "Products", href: "#", icon: Package },
  { label: "Notifications", href: "#", icon: Bell },
  { label: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside
      className="fixed top-0 left-0 bottom-0 w-60 flex flex-col z-20"
      style={{
        background: "var(--surface)",
        borderRight: "1px solid var(--border-color)",
      }}
    >
      {/* Logo */}
      <div
        className="px-6 py-7"
        style={{ borderBottom: "1px solid var(--border-color)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background:
                "linear-gradient(135deg, var(--accent), var(--accent2))",
            }}
          >
            <Zap size={16} color="white" />
          </div>
          <div>
            <div
              className="font-bold text-lg leading-none"
              style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}
            >
              Dashify
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
              Analytics Platform
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p
          className="px-3 mb-2 text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--muted)" }}
        >
          Main
        </p>
        {NAV.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <button
              key={item.href}
              onClick={() => item.href !== "#" && router.push(item.href)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative"
              style={
                active
                  ? {
                      background: "rgba(124,106,247,0.12)",
                      color: "var(--accent)",
                    }
                  : { color: "var(--muted)" }
              }
              onMouseEnter={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--surface2)";
                  (e.currentTarget as HTMLElement).style.color = "var(--text)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                  (e.currentTarget as HTMLElement).style.color = "var(--muted)";
                }
              }}
            >
              {active && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-r"
                  style={{ background: "var(--accent)" }}
                />
              )}
              <Icon size={17} />
              <span>{item.label}</span>
              {item.badge && (
                <span
                  className="ml-auto text-white text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: "var(--accent2)", fontSize: "10px" }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div
        className="px-3 py-4"
        style={{ borderTop: "1px solid var(--border-color)" }}
      >
        {/* <div className="px-3 py-3 rounded-xl mb-3 text-xs"
          style={{ background: "rgba(124,106,247,0.1)", border: "1px solid rgba(124,106,247,0.2)" }}>
          <p className="font-semibold mb-0.5" style={{ color: "var(--accent)" }}>Upgrade to Pro</p>
          <p style={{ color: "var(--muted)" }}>Unlock all features & reports</p>
        </div> */}
        <div
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer group"
          style={{ background: "var(--surface2)" }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{
              fontFamily: "Syne, sans-serif",
              background:
                "linear-gradient(135deg, var(--accent), var(--accent2))",
            }}
          >
            AK
          </div>
          <div className="flex-1 min-w-0">
            <div
              className="text-sm font-medium truncate"
              style={{ color: "var(--text)" }}
            >
              Arjun Kumar
            </div>
            <div className="text-xs truncate" style={{ color: "var(--muted)" }}>
              Super Admin
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: "var(--muted)" }}
            title="Logout"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
