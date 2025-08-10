import { getAnalytics } from "@/lib/api";
import type { Analytics } from "@/types";

export const revalidate = 600; // 10 minutes

export default async function AnalyticsPage() {
  const analytics: Analytics = await getAnalytics();

  return (
    <div>
      <h1 className="page-title">Analytics</h1>
      <p className="page-subtitle mb-6">
        Performance metrics (updated every 10 minutes with ISR)
      </p>

      <div className="grid grid-2">
        <div className="card">
          <h3 className="card-title">Page Views This Month</h3>
          <div
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#3b82f6",
              marginBottom: "1rem",
            }}
          >
            {analytics.monthlyViews.toLocaleString()}
          </div>
          <div style={{ color: "#10b981" }}>
            ↗ +{analytics.viewsGrowth}% from last month
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Average Session Duration</h3>
          <div
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              color: "#10b981",
              marginBottom: "1rem",
            }}
          >
            {analytics.avgSessionDuration}
          </div>
          <div style={{ color: "#64748b" }}>Time users spend on our site</div>
        </div>
      </div>

      <div className="card mt-6">
        <h3 className="card-title">Top Performing Posts</h3>
        <div className="mt-4">
          {analytics.topPosts.map((post, index) => (
            <div
              key={post.slug}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "0.75rem 0",
                borderBottom:
                  index < analytics.topPosts.length - 1
                    ? "1px solid #e2e8f0"
                    : "none",
              }}
            >
              <span>{post.title}</span>
              <span style={{ color: "#64748b" }}>
                {post.views.toLocaleString()} views
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="card mt-6">
        <h3 className="card-title">ISR Information</h3>
        <p>
          This analytics page uses Incremental Static Regeneration (ISR) with a
          10-minute revalidation period. This means the page is statically
          generated for fast loading, but the data is refreshed every 10 minutes
          to keep analytics current.
        </p>
        <div className="card-meta mt-2">
          Last generated: {new Date().toLocaleString()}
        </div>
      </div>
    </div>
  );
}
