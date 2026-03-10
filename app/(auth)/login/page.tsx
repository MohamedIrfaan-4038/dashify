"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Eye, EyeOff, Loader2, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@dashify.com");
  const [password, setPassword] = useState("admin123");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    const success = login(email, password);
    if (success) {
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Use admin@dashify.com / admin123");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: "var(--bg)" }}>

      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--accent)" }} />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{ background: "var(--accent2)" }} />
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "linear-gradient(var(--border-color) 1px, transparent 1px), linear-gradient(90deg, var(--border-color) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }} />
      </div>

      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <div className="relative w-full max-w-md mx-4 p-8 rounded-2xl animate-fade-up"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border-color)",
          boxShadow: "0 24px 60px rgba(0,0,0,0.3)",
        }}>

        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))" }}>
            <span className="text-white text-2xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>D</span>
          </div>
          <h1 className="text-2xl font-bold mb-1" style={{ fontFamily: "Syne, sans-serif", color: "var(--text)" }}>
            Welcome back
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "14px" }}>Sign in to your Dashify account</p>
        </div>

        {/* Demo hint */}
        <div className="mb-6 p-3 rounded-xl text-xs flex items-start gap-2"
          style={{ background: "rgba(124,106,247,0.1)", border: "1px solid rgba(124,106,247,0.2)", color: "var(--accent)" }}>
          <span>💡</span>
          <span>Demo: <strong>admin@dashify.com</strong> / <strong>admin123</strong></span>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl text-xs flex items-start gap-2 animate-fade-in"
            style={{ background: "rgba(249,124,106,0.1)", border: "1px solid rgba(249,124,106,0.2)", color: "var(--accent2)" }}>
            <AlertCircle size={14} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text)" }}>Email address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dashify.com" required
              className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
              style={{ background: "var(--surface2)", border: "1px solid var(--border-color)", color: "var(--text)" }}
              onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "var(--text)" }}>Password</label>
            <div className="relative">
              <input type={showPass ? "text" : "password"} value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" required
                className="w-full px-4 py-3 pr-11 rounded-xl text-sm outline-none transition-all"
                style={{ background: "var(--surface2)", border: "1px solid var(--border-color)", color: "var(--text)" }}
                onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
                onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")} />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted)" }}>
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" />
              <span style={{ color: "var(--muted)", fontSize: "13px" }}>Remember me</span>
            </label>
            <span className="text-xs cursor-pointer hover:underline" style={{ color: "var(--accent)" }}>
              Forgot password?
            </span>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-70"
            style={{ background: "linear-gradient(135deg, var(--accent), #9d8cf8)", color: "#fff", boxShadow: "0 8px 24px rgba(124,106,247,0.3)" }}>
            {loading ? <><Loader2 size={16} className="animate-spin" /> Signing in...</> : "Sign in →"}
          </button>
        </form>

        <p className="text-center text-xs mt-6" style={{ color: "var(--muted)" }}>
          Don&apos;t have an account?{" "}
          <span className="cursor-pointer hover:underline" style={{ color: "var(--accent)" }}>Request access</span>
        </p>
      </div>
    </div>
  );
}
