import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/common/Container";
import { BlogDecorative } from "@/components/blog/BlogDecorative";
import { BeadDivider } from "@/components/blog/BeadDivider";
import { BlogGridClient } from "@/components/blog/BlogGridClient";
import { BLOG_CATEGORIES } from "@/data/blog-categories";
import { getBlogPosts } from "@/services/blogService";

export const metadata: Metadata = {
  title: "Blogs & Articles",
  description: "Reflections, teachings, and articles from Align Aura on Vastu, Numerology, and mindful living.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Hero
        eyebrow="Journal"
        title="Wisdom for Everyday Alignment"
        description="Explore Vastu, Numerology, astrology and practical ways to create greater harmony within your life and spaces."
      />

      <section className="relative overflow-hidden py-20 sm:py-28">
        <BlogDecorative />
        <Container className="relative flex flex-col gap-10">
          <BeadDivider className="mx-auto" />
          <BlogGridClient posts={posts} categories={BLOG_CATEGORIES} />
        </Container>
      </section>
    </>
  );
}
