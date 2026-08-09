import { cn } from "@/lib/utils";

export interface LoaderProps {
  className?: string;
  label?: string;
}

export function Loader({ className, label = "Loading…" }: LoaderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-4 py-16", className)}>
      <span className="relative flex h-10 w-10 items-center justify-center">
        <span
          aria-hidden
          className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-primary-light/40"
        />
        <span
          aria-hidden
          className="absolute inset-1.5 rounded-full border-2 border-border border-t-accent border-r-primary animate-spin"
        />
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(230,161,61,0.6)]" />
      </span>
      <p className="font-sans text-sm tracking-wide text-muted-foreground">{label}</p>
    </div>
  );
}
