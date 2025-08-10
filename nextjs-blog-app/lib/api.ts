import type { Post, Author, Stats, Analytics } from "@/types";

// Mock data for demonstration
const posts: Post[] = [
  {
    id: 1,
    title: "Getting Started with Next.js 14",
    slug: "getting-started-nextjs-14",
    excerpt: "Learn the fundamentals of Next.js 14 and the new App Router",
    content: "Full content here...",
    date: "2024-12-15",
    author: "Alice Johnson",
    category: "Tutorial",
  },
  {
    id: 2,
    title: "TypeScript Best Practices",
    slug: "typescript-best-practices",
    excerpt: "Improve your TypeScript code with these proven patterns",
    content: "Full content here...",
    date: "2024-12-10",
    author: "Bob Smith",
    category: "Best Practices",
  },
  {
    id: 3,
    title: "Understanding Server Components",
    slug: "understanding-server-components",
    excerpt: "Deep dive into React Server Components and their benefits",
    content: "Full content here...",
    date: "2024-12-05",
    author: "Carol Davis",
    category: "React",
  },
  {
    id: 4,
    title: "CSS Grid vs Flexbox",
    slug: "css-grid-vs-flexbox",
    excerpt: "When to use CSS Grid and when to use Flexbox for layouts",
    content: "Full content here...",
    date: "2024-12-01",
    author: "Alice Johnson",
    category: "CSS",
  },
  {
    id: 5,
    title: "API Routes in Next.js",
    slug: "api-routes-nextjs",
    excerpt: "Building robust API endpoints with Next.js API routes",
    content: "Full content here...",
    date: "2024-11-28",
    author: "Bob Smith",
    category: "Backend",
  },
];

const authors: Author[] = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Senior Frontend Developer",
    bio: "Passionate about modern web technologies and user experience design",
    specialties: ["React", "Next.js", "TypeScript", "UI/UX"],
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Full Stack Engineer",
    bio: "Expert in building scalable web applications from frontend to backend",
    specialties: [
      "Node.js",
      "TypeScript",
      "Database Design",
      "API Development",
    ],
  },
  {
    id: 3,
    name: "Carol Davis",
    role: "React Specialist",
    bio: "Deep expertise in React ecosystem and modern development patterns",
    specialties: [
      "React",
      "State Management",
      "Performance Optimization",
      "Testing",
    ],
  },
];

// Simulate async operations with delays
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getPosts(): Promise<Post[]> {
  // Simulate network delay
  await delay(100);
  return posts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  // Simulate network delay
  await delay(150);
  return posts.find((post) => post.slug === slug) || null;
}

export async function getAuthors(): Promise<Author[]> {
  // Simulate network delay
  await delay(100);
  return authors;
}

export async function getStats(): Promise<Stats> {
  // Simulate network delay and real-time data
  await delay(200);
  return {
    totalPosts: posts.length,
    totalViews: Math.floor(Math.random() * 10000) + 5000, // Simulate changing data
    activeUsers: Math.floor(Math.random() * 100) + 50,
  };
}

export async function getAnalytics(): Promise<Analytics> {
  // Simulate network delay
  await delay(250);
  return {
    monthlyViews: 12450,
    viewsGrowth: 15,
    avgSessionDuration: "4m 32s",
    topPosts: [
      {
        title: "Getting Started with Next.js 14",
        slug: "getting-started-nextjs-14",
        views: 2340,
      },
      {
        title: "TypeScript Best Practices",
        slug: "typescript-best-practices",
        views: 1890,
      },
      {
        title: "Understanding Server Components",
        slug: "understanding-server-components",
        views: 1654,
      },
    ],
  };
}
