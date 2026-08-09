import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "flex items-center gap-3",
            align === "left" && "flex-row-reverse justify-end"
          )}
        >
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-accent to-transparent" />
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            {eyebrow}
          </span>
          {align === "center" && (
            <span aria-hidden className="h-px w-8 bg-gradient-to-l from-accent to-transparent" />
          )}
        </div>
      )}
      <h2 className="font-heading text-[32px] leading-[1.2] tracking-wide text-foreground sm:text-[42px]">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl font-sans text-[17px] leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
