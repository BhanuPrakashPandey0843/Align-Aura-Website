"use client";

import * as React from "react";
import { PenLine } from "lucide-react";
import { FeaturedArticleCard } from "@/components/blog/FeaturedArticleCard";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { cn } from "@/lib/utils";
import type { BlogCategory, BlogPost } from "@/types/blog";

export interface BlogGridClientProps {
  posts: BlogPost[];
  categories: BlogCategory[];
}

export function BlogGridClient({ posts, categories }: BlogGridClientProps) {
  const [activeId, setActiveId] = React.useState<string>("all");

  const filtered = activeId === "all" ? posts : posts.filter((post) => post.category?.id === activeId);

  // Only the unfiltered ("All Articles") view gets a dedicated featured
  // slot — filtering by a single category shows a clean, even grid.
  const showFeatured = activeId === "all" && filtered.length > 0;
  const featured = showFeatured ? filtered[0] : null;
  const gridPosts = showFeatured ? filtered.slice(1) : filtered;

  return (
    <div className="flex flex-col gap-10">
      <FadeIn>
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-3"
        >
          <FilterPill label="All Articles" active={activeId === "all"} onClick={() => setActiveId("all")} />
          {categories.map((category) => (
            <FilterPill
              key={category.id}
              label={category.name}
              active={activeId === category.id}
              onClick={() => setActiveId(category.id)}
            />
          ))}
        </div>
      </FadeIn>

      {filtered.length === 0 ? (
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
                New articles on Vastu, Numerology, and intentional living will appear here soon.
                Leave your email and we&rsquo;ll let you know the moment we publish.
              </p>
            </div>
            <NewsletterForm className="justify-center" />
          </div>
        </FadeIn>
      ) : (
        <div key={activeId} className="flex flex-col gap-10">
          {featured && (
            <FadeIn>
              <FeaturedArticleCard post={featured} />
            </FadeIn>
          )}

          <FadeInStagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {gridPosts.map((post, index) => (
              <FadeInStaggerItem
                key={post.id}
                className={cn(index === 0 && !featured && "sm:col-span-2 lg:col-span-2")}
              >
                <ArticleCard post={post} seed={index + 1} size={index === 0 && !featured ? "large" : "default"} />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </div>
      )}
    </div>
  );
}

function FilterPill({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full px-5 py-2.5 font-sans text-sm font-semibold ease-premium transition-all duration-300",
        active
          ? "bg-primary text-primary-foreground shadow-[var(--shadow-glow-aqua)]"
          : "border border-border bg-card text-foreground hover:border-primary-light hover:text-primary-light"
      )}
    >
      {label}
    </button>
  );
}
