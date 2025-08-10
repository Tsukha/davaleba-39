import Link from "next/link";
import { getPosts } from "@/lib/api";
import type { Post } from "@/types";

export default async function HomePage() {
  const posts: Post[] = await getPosts();

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="page-title">Welcome to Our Blog</h1>
        <p className="page-subtitle">
          Discover amazing stories and insights using SSG, SSR, and ISR
        </p>
      </div>

      <div className="grid grid-2">
        {posts.slice(0, 4).map((post) => (
          <div key={post.id} className="card">
            <h2 className="card-title">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <div className="card-meta">
              Published on {new Date(post.date).toLocaleDateString()}
            </div>
            <p className="card-excerpt">{post.excerpt}</p>
            <Link href={`/blog/${post.slug}`} className="btn">
              Read More
            </Link>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="/blog" className="btn btn-secondary">
          View All Posts
        </Link>
      </div>
    </div>
  );
}
