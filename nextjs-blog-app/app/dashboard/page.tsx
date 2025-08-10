import { getStats } from "@/lib/api";
import type { Stats } from "@/types";

// This page uses SSR (Server-Side Rendering)
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const stats: Stats = await getStats();

  return (
    <div>
      <h1 className="page-title">Dashboard Overview</h1>
      <p className="page-subtitle mb-6">
        Real-time statistics (rendered with SSR)
      </p>

      <div className="grid grid-3">
        <div className="card">
          <h3 className="card-title">Total Posts</h3>
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#3b82f6" }}
          >
            {stats.totalPosts}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Total Views</h3>
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#10b981" }}
          >
            {stats.totalViews.toLocaleString()}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Active Users</h3>
          <div
            style={{ fontSize: "2rem", fontWeight: "bold", color: "#f59e0b" }}
          >
            {stats.activeUsers}
          </div>
        </div>
      </div>

      <div className="card mt-6">
        <h3 className="card-title">Recent Activity</h3>
        <div className="card-meta">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
        <p>
          This dashboard shows real-time data that changes frequently, so we use
          Server-Side Rendering (SSR) to ensure the information is always
          current when users visit the page.
        </p>
      </div>
    </div>
  );
}
