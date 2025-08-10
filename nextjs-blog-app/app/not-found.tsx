import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center">
      <h1 className="page-title">404 - Page Not Found</h1>
      <p className="page-subtitle mb-8">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <div className="card" style={{ maxWidth: "500px", margin: "0 auto" }}>
        <h3 className="card-title">What can you do?</h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          <Link href="/" className="btn">
            Go to Home Page
          </Link>
          <Link href="/blog" className="btn btn-secondary">
            Browse Blog Posts
          </Link>
        </div>
      </div>
    </div>
  );
}
