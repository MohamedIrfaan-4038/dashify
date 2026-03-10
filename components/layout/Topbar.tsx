"use client";
import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/dashboard": { title: "Overview", subtitle: "Welcome back, Arjun 👋" },
  "/analytics": { title: "Analytics", subtitle: "Detailed performance insights" },
  "/users": { title: "Users", subtitle: "Manage your user base" },
  "/settings": { title: "Settings", subtitle: "Manage your preferences" },
};

export function Topbar() {
  const pathname = usePathname();
  const page = PAGE_TITLES[pathname] || { title: "Dashboard", subtitle: "" };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-8 py-4"
      style={{ background: "var(--bg)", borderBottom: "1px solid var(--border-color)" }}>
      <div>
        <h1 className="font-bold text-xl" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>{page.title}</h1>
        <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{page.subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm cursor-pointer"
          style={{ background: "var(--surface)", border: "1px solid var(--border-color)", color: "var(--muted)" }}>
          <Search size={14} />
          <span className="text-xs hidden md:block">Search anything...</span>
        </div>
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs"
          style={{ background: "var(--surface)", border: "1px solid var(--border-color)", color: "var(--muted)" }}>
          📅 Jan 1 – Mar 10, 2025
        </div>
        <button className="w-9 h-9 rounded-xl flex items-center justify-center relative"
          style={{ background: "var(--surface)", border: "1px solid var(--border-color)", color: "var(--muted)" }}>
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: "var(--accent2)", border: "1.5px solid var(--bg)" }} />
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
