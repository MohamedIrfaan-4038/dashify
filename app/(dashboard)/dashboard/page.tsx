"use client";
import { STATS } from "@/lib/mock-data";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { TrafficDonut } from "@/components/dashboard/TrafficDonut";
import { RecentUsers } from "@/components/dashboard/RecentUsers";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <StatsCard key={stat.title} stat={stat} index={i} />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3"><RevenueChart /></div>
        <div className="lg:col-span-2"><TrafficDonut /></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentUsers />
        <ActivityFeed />
      </div>
    </div>
  );
}
