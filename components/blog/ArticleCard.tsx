import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCoverArt } from "@/components/blog/ArticleCoverArt";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { formatDate } from "@/utils/date";
import { estimateReadingTime } from "@/utils/format";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types/blog";

export interface ArticleCardProps {
  post: BlogPost;
  seed?: number;
  /** Slightly larger type/spacing for a two-up "medium" slot in the grid. */
  size?: "default" | "large";
  className?: string;
}

export function ArticleCard({ post, seed = 0, size = "default", className }: ArticleCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className={cn("group block h-full outline-none", className)}>
      <article
        className={cn(
          "gradient-border relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)]",
          "border border-border bg-card shadow-[var(--shadow-elevated)]",
          "ease-premium transition-all duration-400",
          "group-hover:-translate-y-1.5 group-hover:border-primary-light/35",
          "group-hover:shadow-[var(--shadow-elevated-hover),var(--shadow-glow-aqua)]",
          "group-focus-visible:-translate-y-1.5 group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2"
        )}
      >
        <ArticleCoverArt
          categorySlug={post.category?.slug}
          imageUrl={post.coverImageUrl}
          seed={seed}
          className={cn("aspect-[4/3] w-full", size === "large" && "sm:aspect-[16/10]")}
          motifClassName="transition-transform duration-500 ease-premium group-hover:scale-[1.03]"
        />
        {/* thin gold frame line where art meets content, echoing ServiceCard */}
        <div aria-hidden className="h-px w-full bg-gradient-to-r from-transparent via-border-strong to-transparent" />

        <div className={cn("flex flex-1 flex-col gap-3 p-6", size === "large" && "sm:p-8")}>
          {post.category && <CategoryBadge name={post.category.name} size={size === "large" ? "md" : "sm"} />}

          <h3
            className={cn(
              "font-heading leading-tight text-foreground transition-colors duration-300 group-hover:text-primary-light",
              size === "large" ? "text-[24px] sm:text-[27px]" : "text-[21px]"
            )}
          >
            {post.title}
          </h3>

          <p className="line-clamp-2 font-sans text-[14.5px] leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-4">
            <span className="font-sans text-xs text-muted-foreground/75">
              {estimateReadingTime(post.content)}
              {post.publishedAt && <> &middot; {formatDate(post.publishedAt)}</>}
            </span>
            <span className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-primary-light">
              Read
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-premium group-hover:translate-x-1"
                aria-hidden
              />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
