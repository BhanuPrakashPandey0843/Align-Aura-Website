export type BlogStatus = "draft" | "published" | "archived";

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string | null;
  category: BlogCategory | null;
  status: BlogStatus;
  authorName: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
}

// Shape used while a blog post is being created/edited in the admin form.
export interface BlogFormValues {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  categoryId: string | null;
  status: BlogStatus;
  coverImageUrl: string | null;
}
