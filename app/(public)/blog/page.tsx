import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Container } from "@/components/common/Container";
import { BlogCard } from "@/components/cards/BlogCard";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { BLOG_CATEGORIES } from "@/data/blog-categories";
import { PenLine } from "lucide-react";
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

      <Container className="flex flex-col gap-10 py-20 sm:py-28">
        {/* Category filter — presentational for now; wire to real filtering
            once posts exist. Keeping it visible even while empty signals
            the section is intentional, not unfinished. */}
        <FadeIn>
          <div className="flex flex-wrap gap-3">
            <span className="rounded-full bg-primary px-5 py-2.5 font-sans text-sm font-semibold text-primary-foreground">
              All Articles
            </span>
            {BLOG_CATEGORIES.map((category) => (
              <span
                key={category.id}
                className="rounded-full border border-border bg-card px-5 py-2.5 font-sans text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {category.name}
              </span>
            ))}
          </div>
        </FadeIn>

        {posts.length === 0 ? (
          <FadeIn>
            <div className="flex flex-col items-center gap-6 rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/30 px-8 py-20 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <PenLine className="h-6 w-6 text-primary-light" aria-hidden />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-2xl text-foreground">
                  Our first reflections are being written
                </h3>
                <p className="max-w-md font-sans text-[15px] leading-relaxed text-muted-foreground">
                  New articles on Vedic wisdom, wellbeing, and intentional living will appear
                  here soon. Leave your email and we&rsquo;ll let you know the moment we publish.
                </p>
              </div>
              <NewsletterForm className="justify-center" />
            </div>
          </FadeIn>
        ) : (
          <FadeInStagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <FadeInStaggerItem key={post.id}>
                <BlogCard post={post} />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        )}
      </Container>
    </>
  );
}
