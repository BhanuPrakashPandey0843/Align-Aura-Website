import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/animations/FadeIn";
import { cn } from "@/lib/utils";

export interface PlaceholderSectionProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tint?: boolean;
  children?: React.ReactNode;
}

// Generic content section used to lay out each page's structure ahead of
// final content/design. Replace the placeholder `children` block with the
// real section content when that part of the site is implemented.
export function PlaceholderSection({
  eyebrow,
  title,
  description,
  align = "left",
  tint = false,
  children,
}: PlaceholderSectionProps) {
  return (
    <section className={cn("relative py-20 sm:py-28", tint && "bg-muted")}>
      {tint && <div aria-hidden className="section-divider absolute inset-x-0 top-0" />}
      <Container className="flex flex-col gap-12">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} align={align} />
        <FadeIn>
          {children ?? (
            // Future implementation: replace with the real section content
            // (copy, imagery, cards, etc.) for this part of the page.
            <div className="rounded-[var(--radius-card)] border border-dashed border-border-strong bg-card/30 p-12 text-center font-sans text-sm text-muted-foreground">
              Content for &ldquo;{title}&rdquo; goes here.
            </div>
          )}
        </FadeIn>
      </Container>
      {tint && <div aria-hidden className="section-divider absolute inset-x-0 bottom-0" />}
    </section>
  );
}
