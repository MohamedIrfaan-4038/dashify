"use client";
import { useState } from "react";
import { useTheme } from "@/components/shared/ThemeProvider";
import { Sun, Moon, Bell, Palette, User, Check } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggle } = useTheme();
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: "Arjun Kumar", email: "admin@dashify.com", role: "Super Admin", bio: "Full-stack developer and SaaS enthusiast." });
  const [notifs, setNotifs] = useState({ email: true, push: true, weekly: false, marketing: false });

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const inputStyle: React.CSSProperties = {
    background: "var(--surface2)", border: "1px solid var(--border-color)",
    color: "var(--text)", borderRadius: "12px", padding: "10px 14px",
    fontSize: "14px", outline: "none", width: "100%", transition: "border-color 0.2s",
  };

  return (
    <div className="max-w-2xl space-y-6">

      {/* Profile */}
      <div className="p-6 rounded-2xl animate-fade-up"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)" }}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(124,106,247,0.15)" }}>
            <User size={16} style={{ color: "var(--accent)" }} />
          </div>
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Profile</h3>
        </div>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold"
            style={{ fontFamily: "Syne, sans-serif", background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}>
            AK
          </div>
          <div>
            <button className="text-sm font-semibold px-4 py-2 rounded-xl"
              style={{ background: "rgba(124,106,247,0.15)", color: "var(--accent)" }}>Change Photo</button>
            <p className="text-xs mt-1.5" style={{ color: "var(--muted)" }}>JPG, PNG up to 2MB</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>Full Name</label>
            <input style={inputStyle} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")} />
          </div>
          <div>
            <label className="block text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>Role</label>
            <input style={inputStyle} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")} />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>Email</label>
            <input style={inputStyle} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")} />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium mb-2" style={{ color: "var(--muted)" }}>Bio</label>
            <textarea rows={3} style={{ ...inputStyle, resize: "none" }} value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")} />
          </div>
        </div>
      </div>

      {/* Appearance */}
      <div className="p-6 rounded-2xl animate-fade-up"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.1s" }}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(106,247,200,0.15)" }}>
            <Palette size={16} style={{ color: "var(--accent3)" }} />
          </div>
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Appearance</h3>
        </div>
        <div className="flex gap-3">
          {(["dark", "light"] as const).map((t) => (
            <button key={t} onClick={() => t !== theme && toggle()}
              className="flex-1 flex items-center gap-3 p-4 rounded-xl border-2 transition-all"
              style={{ background: t === "dark" ? "#111118" : "#ffffff", borderColor: theme === t ? "var(--accent)" : "var(--border-color)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: t === "dark" ? "#1e1e2e" : "#f0f0f8" }}>
                {t === "dark" ? <Moon size={15} style={{ color: "#7c6af7" }} /> : <Sun size={15} style={{ color: "#f97c6a" }} />}
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold capitalize" style={{ color: t === "dark" ? "#e8e8f0" : "#1a1a2e" }}>{t}</p>
                <p className="text-xs" style={{ color: "#888" }}>{t === "dark" ? "Easy on eyes" : "Clean & bright"}</p>
              </div>
              {theme === t && (
                <div className="ml-auto w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "var(--accent)" }}>
                  <Check size={11} color="white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div className="p-6 rounded-2xl animate-fade-up"
        style={{ background: "var(--surface)", border: "1px solid var(--border-color)", animationDelay: "0.2s" }}>
        <div className="flex items-center gap-3 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "rgba(251,191,36,0.15)" }}>
            <Bell size={16} style={{ color: "var(--warning)" }} />
          </div>
          <h3 className="font-bold text-base" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>Notifications</h3>
        </div>
        <div className="space-y-4">
          {[
            { key: "email", label: "Email notifications", desc: "Get notified via email" },
            { key: "push", label: "Push notifications", desc: "In-app notifications" },
            { key: "weekly", label: "Weekly digest", desc: "Summary every Monday" },
            { key: "marketing", label: "Product updates", desc: "News and announcements" },
          ].map((item) => (
            <div key={item.key} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium" style={{ color: "var(--text)" }}>{item.label}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>{item.desc}</p>
              </div>
              <button onClick={() => setNotifs((n) => ({ ...n, [item.key]: !n[item.key as keyof typeof n] }))}
                className="w-11 h-6 rounded-full relative transition-all duration-300"
                style={{ background: notifs[item.key as keyof typeof notifs] ? "var(--accent)" : "var(--border-color)" }}>
                <div className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300"
                  style={{ left: notifs[item.key as keyof typeof notifs] ? "calc(100% - 20px)" : "4px" }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <button onClick={handleSave}
        className="w-full py-3 rounded-xl font-semibold text-sm text-white flex items-center justify-center gap-2 transition-all"
        style={{ background: saved ? "rgba(74,222,128,0.8)" : "linear-gradient(135deg, var(--accent), #9d8cf8)", boxShadow: "0 8px 24px rgba(124,106,247,0.25)" }}>
        {saved ? <><Check size={16} /> Saved!</> : "Save Changes"}
      </button>
    </div>
  );
}
