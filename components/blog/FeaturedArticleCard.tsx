import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCoverArt } from "@/components/blog/ArticleCoverArt";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { formatDate } from "@/utils/date";
import { estimateReadingTime } from "@/utils/format";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/blog";

export function FeaturedArticleCard({ post, className }: { post: BlogPost; className?: string }) {
  return (
    <Link href={`/blog/${post.slug}`} className={cn("group block outline-none", className)}>
      <article
        className={cn(
          "gradient-border relative grid overflow-hidden rounded-[28px] lg:grid-cols-2",
          "border border-border bg-card shadow-[var(--shadow-elevated)]",
          "ease-premium transition-all duration-500",
          "group-hover:-translate-y-1.5 group-hover:border-primary-light/35",
          "group-hover:shadow-[var(--shadow-elevated-hover),var(--shadow-glow-aqua)]",
          "group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2"
        )}
      >
        <ArticleCoverArt
          categorySlug={post.category?.slug}
          imageUrl={post.coverImageUrl}
          seed={3}
          className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[360px]"
          motifClassName="transition-transform duration-700 ease-premium group-hover:scale-[1.03]"
        />

        <div className="flex flex-col justify-center gap-5 p-8 sm:p-10 lg:p-12">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">
            <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
            Featured Article
          </span>

          {post.category && <CategoryBadge name={post.category.name} />}

          <h3 className="font-heading text-[28px] leading-[1.18] tracking-wide text-foreground transition-colors duration-300 group-hover:text-primary-light sm:text-[34px] lg:text-[38px]">
            {post.title}
          </h3>

          <p className="max-w-lg font-sans text-[16px] leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <span className="font-sans text-[13px] text-muted-foreground/80">
              {estimateReadingTime(post.content)}
              {post.publishedAt && <> &middot; {formatDate(post.publishedAt)}</>}
            </span>
          </div>

          <span className="mt-2 inline-flex w-fit items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-primary-light">
            Read Article
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-premium group-hover:translate-x-1.5"
              aria-hidden
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
