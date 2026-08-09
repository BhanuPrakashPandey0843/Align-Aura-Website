import Link from "next/link";
import { PenLine } from "lucide-react";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { BlogCard } from "@/components/cards/BlogCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { FadeInStagger, FadeInStaggerItem } from "@/components/animations/FadeInStagger";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { getBlogPosts } from "@/services/blogService";

// Server Component data fetch — mirrors the /blog page. Returns an empty
// placeholder list until the blog service is connected to a real backend.
export async function WisdomPreview() {
  const posts = (await getBlogPosts()).slice(0, 3);

  return (
    <PlaceholderSection
      eyebrow="Vedic Wisdom"
      title="Reflections for the path"
      description="Teachings and articles on astrology, Ayurveda, and intentional living."
    >
      <div className="flex flex-col gap-10">
        {posts.length === 0 ? (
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
                  New articles on Vedic wisdom, wellbeing, and intentional living will appear
                  here soon.
                </p>
              </div>
            </div>
          </FadeIn>
        ) : (
          <FadeInStagger className="grid gap-8 sm:grid-cols-3">
            {posts.map((post) => (
              <FadeInStaggerItem key={post.id}>
                <BlogCard post={post} />
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        )}

        <Link
          href={PUBLIC_ROUTES.blog}
          className={buttonVariants({ variant: "outline", size: "lg", className: "mx-auto w-fit" })}
        >
          Read more on our blog
        </Link>
      </div>
    </PlaceholderSection>
  );
}
