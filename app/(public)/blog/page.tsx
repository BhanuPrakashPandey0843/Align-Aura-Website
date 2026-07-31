import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/common/Container";
import { BlogCard } from "@/components/cards/BlogCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { getBlogPosts } from "@/services/blogService";

export const metadata: Metadata = {
  title: "Blogs & Articles",
  description: "Reflections, teachings, and articles from Align Aura.",
};

export default async function BlogPage() {
  // Server Component data fetch — currently returns an empty placeholder
  // list until the blog service is connected to a real backend.
  const posts = await getBlogPosts();

  return (
    <>
      <Hero
        eyebrow="Blogs & Articles"
        title="Reflections and teachings"
        description="Articles on Vedic wisdom, wellbeing, and living with intention."
      />

      <Container className="py-20 sm:py-28">
        {posts.length === 0 ? (
          <EmptyState
            title="No articles published yet"
            description="Posts created in the admin panel will appear here once published."
          />
        ) : (
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
