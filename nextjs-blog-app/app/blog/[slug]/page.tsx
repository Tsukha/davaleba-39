import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, getPosts } from "@/lib/api";
import type { Post } from "@/types";

export const revalidate = 3600; // 1 hour

export async function generateStaticParams() {
  const posts = await getPosts();

  return posts.map((post: Post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Next.js Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="blog-post">
      <header className="blog-header">
        <h1 className="blog-title">{post.title}</h1>
        <div className="blog-meta">
          Published on {new Date(post.date).toLocaleDateString()} • Category:{" "}
          {post.category} • By {post.author}
        </div>
      </header>

      <div className="blog-content">
        <p>{post.excerpt}</p>

        <h2>Introduction</h2>
        <p>
          This is a detailed blog post about {post.title.toLowerCase()}. The
          content is being served using ISR (Incremental Static Regeneration),
          which means it's statically generated but can be updated periodically.
        </p>

        <h2>Main Content</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris.
        </p>

        <p>
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident, sunt in culpa qui officia deserunt mollit anim id est
          laborum.
        </p>

        <h2>Conclusion</h2>
        <p>
          This post demonstrates how Next.js can efficiently serve content using
          different rendering strategies. ISR allows us to have the benefits of
          static generation while keeping content fresh.
        </p>
      </div>

      <div className="mt-8 text-center">
        <Link href="/blog" className="btn btn-secondary">
          Back to All Posts
        </Link>
      </div>
    </article>
  );
}
