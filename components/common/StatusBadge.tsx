import { cn } from "@/lib/utils";
import type { BlogStatus } from "@/types/blog";
import type { BookingStatus } from "@/types/booking";

// Uses the theme's own tokens (translucent tints of primary/accent/
// destructive/muted) instead of raw Tailwind palette classes, since the
// site runs a single forced-dark cosmic theme — light-mode swatches like
// `bg-emerald-100 text-emerald-700` read as washed-out and low-contrast
// against the dark teal background.
const STYLES: Record<string, string> = {
  draft: "bg-muted-foreground/10 text-muted-foreground ring-1 ring-inset ring-border-strong",
  published: "bg-primary/12 text-primary-light ring-1 ring-inset ring-primary/25",
  archived: "bg-muted-foreground/10 text-muted-foreground/70 ring-1 ring-inset ring-border",
  pending: "bg-accent/12 text-accent ring-1 ring-inset ring-accent/25",
  confirmed: "bg-primary/12 text-primary-light ring-1 ring-inset ring-primary/25",
  completed: "bg-mint/12 text-mint ring-1 ring-inset ring-mint/25",
  cancelled: "bg-destructive/12 text-destructive ring-1 ring-inset ring-destructive/25",
};

const DOT_STYLES: Record<string, string> = {
  draft: "bg-muted-foreground",
  published: "bg-primary-light",
  archived: "bg-muted-foreground/60",
  pending: "bg-accent",
  confirmed: "bg-primary-light",
  completed: "bg-mint",
  cancelled: "bg-destructive",
};

export function StatusBadge({ status }: { status: BlogStatus | BookingStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-sans text-xs font-semibold capitalize tracking-wide",
        STYLES[status] ?? "bg-muted-foreground/10 text-muted-foreground"
      )}
    >
      <span
        aria-hidden
        className={cn("h-1.5 w-1.5 rounded-full", DOT_STYLES[status] ?? "bg-muted-foreground")}
      />
      {status}
    </span>
  );
}
