export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
}

export interface Author {
  id: number;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
}

export interface Stats {
  totalPosts: number;
  totalViews: number;
  activeUsers: number;
}

export interface Analytics {
  monthlyViews: number;
  viewsGrowth: number;
  avgSessionDuration: string;
  topPosts: {
    title: string;
    slug: string;
    views: number;
  }[];
}
