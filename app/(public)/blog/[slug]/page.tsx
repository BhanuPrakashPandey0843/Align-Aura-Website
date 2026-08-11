import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { StarField } from "@/components/common/StarField";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { ArticleCoverArt } from "@/components/blog/ArticleCoverArt";
import { ArticleContent } from "@/components/blog/ArticleContent";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { FinalCta } from "@/components/sections/FinalCta";
import { buttonVariants } from "@/components/ui/Button";
import { formatDate } from "@/utils/date";
import { estimateReadingTime, initials } from "@/utils/format";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { BLOG_POSTS, getRelatedPosts } from "@/data/blog-posts";
import { getBlogPostBySlug } from "@/services/blogService";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <>
      {/* ================= Article header ================= */}
      <section className="relative overflow-hidden bg-background pb-16 pt-28 sm:pb-20 sm:pt-36">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,171,142,0.14),transparent_60%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_10%,rgba(156,117,48,0.09),transparent_60%)]"
        />
        <StarField count={40} seed={post.slug.length * 17} />

        <Container className="relative">
          <FadeIn className="mx-auto flex max-w-3xl flex-col gap-6">
            <Link
              href={PUBLIC_ROUTES.blog}
              className="w-fit font-sans text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground transition-colors hover:text-primary-light"
            >
              &larr; Back to the Journal
            </Link>

            {post.category && <CategoryBadge name={post.category.name} />}

            <h1 className="font-heading text-[32px] leading-[1.16] tracking-wide text-foreground sm:text-[44px] lg:text-[52px]">
              {post.title}
            </h1>

            <p className="max-w-2xl font-serif text-[20px] italic leading-relaxed text-muted-foreground sm:text-[22px]">
              {post.excerpt}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-sans text-xs font-semibold text-primary-light">
                {initials(post.authorName)}
              </span>
              <div className="flex flex-col">
                <span className="font-sans text-sm font-semibold text-foreground">{post.authorName}</span>
                <span className="font-sans text-xs text-muted-foreground">
                  {post.publishedAt && formatDate(post.publishedAt)} &middot; {estimateReadingTime(post.content)}
                </span>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* ================= Cover art ================= */}
      <Container>
        <FadeIn>
          <ArticleCoverArt
            categorySlug={post.category?.slug}
            imageUrl={post.coverImageUrl}
            seed={post.slug.length}
            className="aspect-[16/9] w-full rounded-[28px] border border-border shadow-[var(--shadow-elevated)] sm:aspect-[21/9]"
          />
        </FadeIn>
      </Container>

      {/* ================= Article body ================= */}
      <Container className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <ArticleContent content={post.content} />
          </FadeIn>

          <FadeIn className="mt-14 flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-border bg-muted/60 px-8 py-10 text-center">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              Curious what this means for you?
            </span>
            <h3 className="font-heading text-[22px] text-foreground sm:text-[26px]">
              Explore a personal reading with AlignAura
            </h3>
            <Link href={PUBLIC_ROUTES.contact} className={buttonVariants({ size: "lg", className: "mt-1" })}>
              Book a Session
            </Link>
          </FadeIn>
        </div>
      </Container>

      {/* ================= Related articles ================= */}
      {related.length > 0 && (
        <section className="bg-muted py-20 sm:py-28">
          <Container className="flex flex-col gap-12">
            <SectionHeading eyebrow="Continue Reading" title="Related articles" />
            <FadeInStagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((relatedPost, index) => (
                <FadeInStaggerItem key={relatedPost.id}>
                  <ArticleCard post={relatedPost} seed={index + 20} />
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </Container>
        </section>
      )}

      <FinalCta />
    </>
  );
}
