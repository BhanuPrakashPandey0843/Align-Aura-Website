import Link from "next/link";
import { PenLine } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FeaturedArticleCard } from "@/components/blog/FeaturedArticleCard";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { BlogDecorative } from "@/components/blog/BlogDecorative";
import { BeadDivider } from "@/components/blog/BeadDivider";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { getBlogPosts } from "@/services/blogService";

// Premium "Blogs & Articles" section for the Home page — the editorial
// evolution of the Hero/Who We Are visual language: same light
// background, aqua/gold accents, and FadeIn/FadeInStagger reveal system,
// applied to a magazine-style featured article + grid composition.
export async function WisdomPreview() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;
  const gridPosts = rest.slice(0, 3);

  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      <BlogDecorative />

      <Container className="relative flex flex-col gap-14 sm:gap-16">
        <div className="flex flex-col items-center gap-6">
          <FadeIn>
            <SectionHeading
              eyebrow="Blogs & Articles"
              title="Wisdom for Your Space, Numbers & Journey"
              description="Explore practical insights on Vastu, Numerology, energy alignment and mindful living."
              align="center"
              className="mx-auto"
            />
          </FadeIn>
          <BeadDivider delay={0.1} />
        </div>

        {posts.length === 0 || !featured ? (
          <FadeIn>
            <div className="flex flex-col items-center gap-6 rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/30 px-8 py-16 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <PenLine className="h-6 w-6 text-primary-light" aria-hidden />
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-2xl text-foreground">
                  Our first reflections are being written
                </h3>
                <p className="max-w-md font-sans text-[15px] leading-relaxed text-muted-foreground">
                  New articles on Vastu, Numerology, and intentional living will appear here soon.
                </p>
              </div>
            </div>
          </FadeIn>
        ) : (
          <div className="flex flex-col gap-8 sm:gap-10">
            <FadeIn delay={0.15}>
              <FeaturedArticleCard post={featured} />
            </FadeIn>

            {gridPosts.length > 0 && (
              <FadeInStagger
                className="grid gap-8 sm:grid-cols-3"
                delayChildren={0.25}
                staggerChildren={0.1}
              >
                {gridPosts.map((post, index) => (
                  <FadeInStaggerItem key={post.id}>
                    <ArticleCard post={post} seed={index + 10} />
                  </FadeInStaggerItem>
                ))}
              </FadeInStagger>
            )}
          </div>
        )}

        <FadeIn className="mx-auto flex max-w-xl flex-col items-center gap-5 pt-4 text-center">
          <BeadDivider />
          <h3 className="font-heading text-[24px] text-foreground sm:text-[28px]">
            Explore the AlignAura Journal
          </h3>
          <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
            Discover more insights on Vastu, Numerology and living in alignment.
          </p>
          <Link href={PUBLIC_ROUTES.blog} className={buttonVariants({ variant: "outline", size: "lg", className: "mt-1" })}>
            View All Articles
            <span aria-hidden className="ml-1">→</span>
          </Link>
        </FadeIn>
      </Container>
    </section>
  );
}
