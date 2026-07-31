import { cn } from "@/lib/utils";

export interface LoaderProps {
  className?: string;
  label?: string;
}

export function Loader({ className, label = "Loading…" }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 py-16", className)}>
      <span
        aria-hidden
        className="h-8 w-8 animate-spin rounded-full border-2 border-border border-t-foreground"
      />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
