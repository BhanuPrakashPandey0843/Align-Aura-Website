import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { formatDate } from "@/utils/date";
import type { BlogPost } from "@/types/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted" aria-hidden>
          <div className="h-full w-full scale-100 bg-gradient-to-br from-muted to-border/60 transition-transform duration-500 ease-out group-hover:scale-105" />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-7">
          {post.category && (
            <span className="inline-flex w-fit items-center rounded-full bg-accent/10 px-3 py-1 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
              {post.category.name}
            </span>
          )}
          <h3 className="font-heading text-[24px] leading-tight text-foreground transition-colors group-hover:text-primary sm:text-[26px]">
            {post.title}
          </h3>
          <p className="line-clamp-2 font-sans text-[15px] leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>
          {post.publishedAt && (
            <span className="mt-auto pt-3 font-sans text-xs text-muted-foreground/80">
              {formatDate(post.publishedAt)}
            </span>
          )}
        </div>
      </Card>
    </Link>
  );
}
