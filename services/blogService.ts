import type { BlogFormValues, BlogPost } from "@/types/blog";

// Service-layer placeholders for the Blog module. Each function is typed
// against the final shape so callers don't need to change when a real
// backend (e.g. Firestore) is connected — only the function bodies do.

export async function getBlogPosts(): Promise<BlogPost[]> {
  // TODO: replace with real data fetching (e.g. Firestore query).
  return [];
}

export async function getBlogPostById(_id: string): Promise<BlogPost | null> {
  // TODO: replace with real data fetching.
  return null;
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
