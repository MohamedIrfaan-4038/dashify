import { User, StatCard, ActivityItem, ChartData } from "@/types";

export const MOCK_USERS: User[] = [
  { id: "1", name: "Sara Rodriguez", email: "sara@acme.com", avatar: "SR", plan: "Pro", status: "Active", revenue: 240, joined: "Jan 12, 2025", location: "New York, US" },
  { id: "2", name: "Mike Kowalski", email: "mike@techco.io", avatar: "MK", plan: "Starter", status: "Pending", revenue: 49, joined: "Jan 18, 2025", location: "Warsaw, PL" },
  { id: "3", name: "Amy Liu", email: "amy@startupx.com", avatar: "AL", plan: "Enterprise", status: "Active", revenue: 980, joined: "Feb 1, 2025", location: "Singapore" },
  { id: "4", name: "John Doe", email: "john@agency.co", avatar: "JD", plan: "Pro", status: "Inactive", revenue: 240, joined: "Feb 5, 2025", location: "London, UK" },
  { id: "5", name: "Priya Patel", email: "priya@design.in", avatar: "PP", plan: "Pro", status: "Active", revenue: 240, joined: "Feb 8, 2025", location: "Mumbai, IN" },
  { id: "6", name: "Carlos Mendez", email: "carlos@webdev.mx", avatar: "CM", plan: "Enterprise", status: "Active", revenue: 980, joined: "Feb 14, 2025", location: "Mexico City" },
  { id: "7", name: "Emma Wilson", email: "emma@saas.uk", avatar: "EW", plan: "Starter", status: "Active", revenue: 49, joined: "Feb 20, 2025", location: "Manchester, UK" },
  { id: "8", name: "David Kim", email: "david@appco.kr", avatar: "DK", plan: "Pro", status: "Pending", revenue: 240, joined: "Mar 1, 2025", location: "Seoul, KR" },
  { id: "9", name: "Laura Becker", email: "laura@studio.de", avatar: "LB", plan: "Enterprise", status: "Active", revenue: 980, joined: "Mar 3, 2025", location: "Berlin, DE" },
  { id: "10", name: "Tom Harris", email: "tom@ventures.au", avatar: "TH", plan: "Starter", status: "Inactive", revenue: 49, joined: "Mar 7, 2025", location: "Sydney, AU" },
  { id: "11", name: "Nadia Osei", email: "nadia@creative.ng", avatar: "NO", plan: "Pro", status: "Active", revenue: 240, joined: "Mar 9, 2025", location: "Lagos, NG" },
  { id: "12", name: "Felix Turner", email: "felix@iodev.ca", avatar: "FT", plan: "Starter", status: "Pending", revenue: 49, joined: "Mar 10, 2025", location: "Toronto, CA" },
];

export const STATS: StatCard[] = [
  { title: "Total Revenue", value: "$48,295", change: "12.4%", up: true, icon: "💰", color: "accent", progress: 72 },
  { title: "Active Users", value: "3,842", change: "8.1%", up: true, icon: "👥", color: "accent2", progress: 58 },
  { title: "Orders", value: "1,204", change: "2.3%", up: false, icon: "📦", color: "accent3", progress: 45 },
  { title: "Satisfaction", value: "94.2%", change: "4.7%", up: true, icon: "⭐", color: "warning", progress: 94 },
];

export const CHART_DATA: ChartData[] = [
  { month: "Jan", revenue: 28000, expenses: 18000, users: 1200 },
  { month: "Feb", revenue: 32000, expenses: 19500, users: 1540 },
  { month: "Mar", revenue: 27000, expenses: 17000, users: 1380 },
  { month: "Apr", revenue: 38000, expenses: 21000, users: 1820 },
  { month: "May", revenue: 43000, expenses: 22500, users: 2100 },
  { month: "Jun", revenue: 39000, expenses: 20000, users: 2350 },
  { month: "Jul", revenue: 45000, expenses: 23000, users: 2700 },
  { month: "Aug", revenue: 48295, expenses: 24000, users: 3100 },
];

export const ACTIVITY: ActivityItem[] = [
  { id: "1", title: "New subscription — Pro Plan", description: "sara@acme.com · $240/yr", time: "2m ago", icon: "💳", color: "rgba(124,106,247,0.15)" },
  { id: "2", title: "Deployment successful", description: "v2.4.1 pushed to production", time: "18m ago", icon: "✅", color: "rgba(74,222,128,0.15)" },
  { id: "3", title: "Payment failed", description: "mike@techco.io · Retry scheduled", time: "1h ago", icon: "⚠️", color: "rgba(249,124,106,0.15)" },
  { id: "4", title: "New user registered", description: "amy@startupx.com · Enterprise", time: "3h ago", icon: "👤", color: "rgba(251,191,36,0.15)" },
  { id: "5", title: "API rate limit reached", description: "carlos@webdev.mx · Auto-upgraded", time: "5h ago", icon: "🔔", color: "rgba(106,247,200,0.15)" },
];

export const TRAFFIC_DATA = [
  { name: "Organic Search", value: 67, color: "#7c6af7" },
  { name: "Paid Ads", value: 22, color: "#f97c6a" },
  { name: "Referral", value: 11, color: "#6af7c8" },
];
