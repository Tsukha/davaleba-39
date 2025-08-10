import { getAuthors } from "@/lib/api";
import type { Author } from "@/types";

export default async function AboutPage() {
  const authors: Author[] = await getAuthors();

  return (
    <div>
      <div className="mb-8">
        <h1 className="page-title">About Us</h1>
        <p className="page-subtitle">
          Meet our team of passionate writers and developers
        </p>
      </div>

      <div className="profile-section">
        <h2 className="card-title mb-4">Our Mission</h2>
        <p className="mb-4">
          We're dedicated to sharing knowledge about modern web development,
          particularly focusing on React, Next.js, and TypeScript. Our blog
          demonstrates various rendering strategies including SSG, SSR, and ISR.
        </p>
        <p>
          This page is statically generated at build time, making it fast and
          SEO-friendly while keeping our content fresh and engaging.
        </p>
      </div>

      <div className="mb-6">
        <h2 className="card-title mb-4">Our Team</h2>
        <div className="grid grid-2">
          {authors.map((author) => (
            <div key={author.id} className="profile-section">
              <div className="profile-header">
                <div className="avatar">{author.name.charAt(0)}</div>
                <div className="profile-info">
                  <h3>{author.name}</h3>
                  <p>{author.role}</p>
                </div>
              </div>
              <p>{author.bio}</p>
              <div className="mt-4">
                <strong>Specialties:</strong> {author.specialties.join(", ")}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h2 className="card-title mb-4">Technical Stack</h2>
        <p className="mb-4">
          This application is built with modern web technologies:
        </p>
        <div className="grid grid-3">
          <div className="card">
            <h3 className="card-title">Next.js 14</h3>
            <p>React framework with App Router</p>
          </div>
          <div className="card">
            <h3 className="card-title">TypeScript</h3>
            <p>Type-safe development</p>
          </div>
          <div className="card">
            <h3 className="card-title">CSS</h3>
            <p>Custom styling with modern CSS</p>
          </div>
        </div>
      </div>
    </div>
  );
}
