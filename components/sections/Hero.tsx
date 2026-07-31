import { Container } from "@/components/common/Container";
import { FadeIn } from "@/components/animations/FadeIn";
import { cn } from "@/lib/utils";

export interface HeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: React.ReactNode;
}

// Generic hero used at the top of every public page. Swap in
// page-specific imagery/CTAs when the final designs are ready.
export function Hero({ eyebrow, title, description, align = "left", children }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32">
      {/* subtle decorative accent, kept quiet and out of the way of content */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-72 w-72 rounded-full bg-primary/[0.06] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-20%] left-[-8%] h-64 w-64 rounded-full bg-accent/[0.08] blur-3xl"
      />

      <Container className="relative">
        <FadeIn
          className={cn(
            "flex max-w-3xl flex-col gap-6",
            align === "center" && "mx-auto items-center text-center"
          )}
        >
          {eyebrow && (
            <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-[38px] leading-[1.1] tracking-[-0.01em] text-foreground sm:text-[52px] lg:text-[64px] lg:tracking-[-0.02em]">
            {title}
          </h1>
          {description && (
            <p className="max-w-2xl font-sans text-lg leading-[1.7] text-muted-foreground sm:text-[22px]">
              {description}
            </p>
          )}
          {children}
        </FadeIn>
      </Container>
    </section>
  );
}
