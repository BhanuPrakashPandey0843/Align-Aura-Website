import { Logo } from "@/components/common/Logo";

export function PageLoading({ label }: { label?: string }) {
  return (
    <div className="relative flex min-h-[70vh] w-full flex-col items-center justify-center gap-6 overflow-hidden">
      {/* quiet cosmic backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]"
      />

      <div className="relative flex flex-col items-center gap-6">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <span
            aria-hidden
            className="absolute inset-0 rounded-full border border-accent/30 animate-spin-slow"
          />
          <span
            aria-hidden
            className="absolute inset-[-10px] rounded-full border border-dashed border-primary-light/25 animate-spin-reverse-slow"
          />
          <span className="animate-glow-pulse">
            <Logo size="sm" className="h-14 w-14" />
          </span>
        </div>
        <p className="font-sans text-sm tracking-[0.15em] uppercase text-muted-foreground">
          {label ?? "Aligning your energy…"}
        </p>
      </div>
    </div>
  );
}
