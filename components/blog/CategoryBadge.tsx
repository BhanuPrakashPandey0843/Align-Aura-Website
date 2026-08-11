import { cn } from "@/lib/utils";

export interface CategoryBadgeProps {
  name: string;
  size?: "sm" | "md";
  tone?: "onLight" | "onDark";
  className?: string;
}

// Refined category label used across the Journal — small uppercase type,
// wide letter-spacing, and a thin gold accent line rather than a filled
// "tag" pill, so it reads as editorial rather than a generic Bootstrap
// badge (see globals.css for the shared gold/aqua token set).
export function CategoryBadge({ name, size = "md", tone = "onLight", className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 font-sans font-semibold uppercase",
        size === "sm" ? "text-[10px] tracking-[0.22em]" : "text-[11px] tracking-[0.28em]",
        tone === "onLight" ? "text-accent" : "text-[#dba956]",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "rounded-full",
          size === "sm" ? "h-1 w-1" : "h-1.5 w-1.5",
          tone === "onLight" ? "bg-accent/70" : "bg-[#dba956]/70"
        )}
      />
      <span
        aria-hidden
        className={cn(
          "h-px",
          size === "sm" ? "w-3" : "w-4",
          tone === "onLight" ? "bg-accent/70" : "bg-[#dba956]/70"
        )}
      />
      {name}
    </span>
  );
}
