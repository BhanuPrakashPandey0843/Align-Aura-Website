import type { BlogFormValues, BlogPost } from "@/types/blog";
import { BLOG_POSTS } from "@/data/blog-posts";

// Service-layer for the Blog module. Reads currently return the curated
// sample content in data/blog-posts.ts until a real backend (e.g.
// Firestore) is connected — callers (pages, admin forms) are already
// typed against the final shape, so only these bodies change later.

export async function getBlogPosts(): Promise<BlogPost[]> {
  // TODO: replace with real data fetching (e.g. Firestore query).
  return BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  return BLOG_POSTS.find((post) => post.slug === slug) ?? null;
}

export async function getBlogPostById(id: string): Promise<BlogPost | null> {
  // TODO: replace with real data fetching.
  return BLOG_POSTS.find((post) => post.id === id) ?? null;
}

export async function createBlogPost(
  _values: BlogFormValues
): Promise<BlogPost> {
  throw new Error("createBlogPost is not implemented yet.");
}

export async function updateBlogPost(
  _id: string,
  _values: Partial<BlogFormValues>
): Promise<BlogPost> {
  throw new Error("updateBlogPost is not implemented yet.");
}

export async function deleteBlogPost(_id: string): Promise<void> {
  throw new Error("deleteBlogPost is not implemented yet.");
}
