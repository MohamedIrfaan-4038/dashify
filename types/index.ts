export interface User {
  id: string; name: string; email: string; avatar: string;
  plan: "Starter" | "Pro" | "Enterprise";
  status: "Active" | "Pending" | "Inactive";
  revenue: number; joined: string; location: string;
}
export interface StatCard {
  title: string; value: string; change: string; up: boolean;
  icon: string; color: string; progress: number;
}
export interface ActivityItem {
  id: string; title: string; description: string; time: string; icon: string; color: string;
}
export interface ChartData {
  month: string; revenue: number; expenses: number; users: number;
}
