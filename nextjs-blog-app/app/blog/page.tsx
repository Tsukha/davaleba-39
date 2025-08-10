import Link from "next/link";
import { getPosts } from "@/lib/api";
import type { Post } from "@/types";

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts: Post[] = await getPosts();

  return (
    <div>
      <div className="mb-8">
        <h1 className="page-title">All Blog Posts</h1>
        <p className="page-subtitle">
          Explore our collection of articles (rendered with SSR)
        </p>
      </div>

      <div className="grid">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <h2 className="card-title">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <div className="card-meta">
              Published on {new Date(post.date).toLocaleDateString()} •
              Category: {post.category}
            </div>
            <p className="card-excerpt">{post.excerpt}</p>
            <div className="mt-4">
              <Link href={`/blog/${post.slug}`} className="btn">
                Read Full Post
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8">
        <Link href="/" className="btn btn-secondary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
