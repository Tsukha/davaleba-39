import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="grid"
      style={{ gridTemplateColumns: "250px 1fr", gap: "2rem" }}
    >
      <aside
        style={{
          background: "white",
          padding: "1.5rem",
          borderRadius: "0.75rem",
          height: "fit-content",
        }}
      >
        <h3 style={{ marginBottom: "1rem", fontWeight: "bold" }}>Dashboard</h3>
        <nav>
          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.5rem",
            }}
          >
            <li>
              <Link
                href="/dashboard"
                style={{
                  display: "block",
                  padding: "0.5rem",
                  borderRadius: "0.25rem",
                }}
              >
                Overview
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/analytics"
                style={{
                  display: "block",
                  padding: "0.5rem",
                  borderRadius: "0.25rem",
                }}
              >
                Analytics
              </Link>
            </li>
            <li>
              <Link
                href="/dashboard/settings"
                style={{
                  display: "block",
                  padding: "0.5rem",
                  borderRadius: "0.25rem",
                }}
              >
                Settings
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      <div>{children}</div>
    </div>
  );
}
