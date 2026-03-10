"use client";

const ADMIN = { email: "admin@dashify.com", password: "admin123" };

export function useAuth() {
  const login = (email: string, password: string): boolean => {
    if (email === ADMIN.email && password === ADMIN.password) {
      localStorage.setItem("dashify_auth", "true");
      return true;
    }
    return false;
  };
  const logout = () => localStorage.removeItem("dashify_auth");
  const isLoggedIn = (): boolean => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem("dashify_auth") === "true";
  };
  return { login, logout, isLoggedIn };
}
