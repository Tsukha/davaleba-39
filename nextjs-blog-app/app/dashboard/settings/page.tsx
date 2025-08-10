// This page uses SSG (Static Site Generation)
export default function SettingsPage() {
  return (
    <div>
      <h1 className="page-title">Settings</h1>
      <p className="page-subtitle mb-6">
        Configure your preferences (static page using SSG)
      </p>

      <div className="card">
        <h3 className="card-title">Account Settings</h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Display Name
            </label>
            <input
              type="text"
              defaultValue="John Doe"
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "0.5rem",
                fontSize: "1rem",
              }}
            />
          </div>

          <div>
            <label
              style={{
                display: "block",
                marginBottom: "0.5rem",
                fontWeight: "500",
              }}
            >
              Email
            </label>
            <input
              type="email"
              defaultValue="john@example.com"
              style={{
                width: "100%",
                padding: "0.75rem",
                border: "1px solid #d1d5db",
                borderRadius: "0.5rem",
                fontSize: "1rem",
              }}
            />
          </div>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Preferences</h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <label
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <input type="checkbox" defaultChecked />
            Email notifications for new posts
          </label>

          <label
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <input type="checkbox" />
            Weekly newsletter subscription
          </label>

          <label
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <input type="checkbox" defaultChecked />
            Dark mode (coming soon)
          </label>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Rendering Method</h3>
        <p>
          This settings page uses Static Site Generation (SSG) because the
          settings interface doesn't change frequently and can be pre-rendered
          at build time for optimal performance.
        </p>
        <div className="mt-4">
          <button className="btn">Save Settings</button>
        </div>
      </div>
    </div>
  );
}
