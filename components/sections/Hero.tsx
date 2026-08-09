import { Container } from "@/components/common/Container";
import { FadeIn } from "@/components/animations/FadeIn";
import { StarField } from "@/components/common/StarField";
import { ZodiacRing } from "@/components/common/ZodiacRing";
import { cn } from "@/lib/utils";

export interface HeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

// Generic hero used at the top of every public page. Same props/contract
// as before — only the visual treatment changed to a cosmic, dark-teal
// scene with stars, nebula glow, and a slowly-turning zodiac ring.
export function Hero({ eyebrow, title, description, align = "left", children }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-background py-28 sm:py-36">
      {/* base radial nebula wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(37,171,142,0.16),transparent_60%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_20%,rgba(181,138,55,0.1),transparent_60%)]"
      />

      <StarField count={70} seed={11} />

      {/* floating aura blobs */}
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-primary/[0.14] blur-[90px]"
      />
      <div
        aria-hidden
        className="animate-float-slower pointer-events-none absolute bottom-[-15%] left-[-10%] h-72 w-72 rounded-full bg-accent/[0.12] blur-[90px]"
      />
      <div
        aria-hidden
        className="animate-float-slow pointer-events-none absolute right-[8%] top-[55%] h-40 w-40 rounded-full bg-mint/[0.12] blur-[70px]"
      />

      {/* decorative zodiac ring — hidden on small screens, right-aligned on large */}
      <div className="pointer-events-none absolute right-[-60px] top-1/2 hidden -translate-y-1/2 lg:block xl:right-[0px]">
        <ZodiacRing className="h-[380px] w-[380px] opacity-70" />
      </div>

      <Container className="relative">
        <FadeIn
          className={cn(
            "flex max-w-3xl flex-col gap-7",
            align === "center" && "mx-auto items-center text-center"
          )}
        >
          {eyebrow && (
            <span
              className={cn(
                "inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent",
                align === "center" && "mx-auto"
              )}
            >
              <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-[36px] leading-[1.18] tracking-wide text-foreground sm:text-[50px] lg:text-[62px]">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl font-sans text-lg leading-[1.75] text-muted-foreground sm:text-[20px]">
              {description}
            </p>
          )}
          {children}
        </FadeIn>
      </Container>

      {/* soft bottom fade into whatever section follows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
}
