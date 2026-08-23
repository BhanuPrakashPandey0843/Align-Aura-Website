import { cn } from "@/lib/utils";
import { StarField } from "@/components/common/StarField";
import { VastuMotif, NumerologyMotif, NumeroVastuMotif } from "@/components/common/ServiceMotifs";
import { StardustLinkButton } from "@/components/ui/StardustButton";
import type { PremiumService } from "@/data/services";

const MOTIFS: Record<PremiumService["motif"], React.ComponentType<{ className?: string }>> = {
  vastu: VastuMotif,
  numerology: NumerologyMotif,
  "numero-vastu": NumeroVastuMotif,
};

export function ServiceCard({ service, index = 0 }: { service: PremiumService; index?: number }) {
  const Motif = MOTIFS[service.motif];

  return (
    <article
      className={cn(
        "group relative isolate flex h-full flex-col overflow-hidden rounded-[28px]",
        "border border-[rgba(219,169,86,0.22)] bg-[linear-gradient(165deg,#123a30_0%,#0e2822_55%,#0a1d19_100%)]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_20px_50px_-18px_rgba(0,0,0,0.6)]",
        "ease-premium transition-all duration-500",
        "hover:-translate-y-2 hover:scale-[1.015] hover:border-[rgba(219,169,86,0.55)]",
        "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_34px_70px_-20px_rgba(0,0,0,0.65),0_0_46px_-8px_rgba(63,210,176,0.32),0_0_64px_-14px_rgba(219,169,86,0.28)]"
      )}
    >
      {/* animated gold shimmer sweeping the border, on hover only */}
      <span
        aria-hidden
        className="animate-border-shimmer pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(115deg, transparent 42%, rgba(219,169,86,0.22) 50%, transparent 58%)",
        }}
      />

      {/* ================= image / motif area ================= */}
      <div className="relative h-[188px] shrink-0 overflow-hidden sm:h-[208px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_18%,rgba(63,210,176,0.24),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_82%_88%,rgba(219,169,86,0.18),transparent_65%)]" />
        <StarField count={14} seed={index * 31 + 5} className="opacity-60" />

        <div
          aria-hidden
          className="absolute inset-0 flex items-center justify-center opacity-90 transition-transform duration-700 ease-premium group-hover:scale-[1.06]"
        >
          <Motif className="h-[80%] w-[80%] text-[#dba956]" />
        </div>

        {/* soft light sweeping across the image on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(100deg,transparent_30%,rgba(255,255,255,0.1)_50%,transparent_70%)] transition-transform duration-[1400ms] ease-out group-hover:translate-x-full"
        />

        {/* vignette — blends the image into the card body below */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#0e2822]" />
        {/* thin gold frame line */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-7 bottom-4 h-px bg-gradient-to-r from-transparent via-[rgba(219,169,86,0.55)] to-transparent"
        />
      </div>

      {/* ================= content ================= */}
      <div className="relative flex flex-1 flex-col gap-4 p-7 sm:p-8">
        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-[#dba956]">
          {service.category}
        </span>
        <h3 className="font-heading text-[24px] leading-tight tracking-wide text-[#f6f0e4] sm:text-[26px]">
          {service.title}
        </h3>
        <p className="font-sans text-[15px] leading-relaxed text-[#f6f0e4]/70">{service.description}</p>

        <div className="mt-auto flex flex-col gap-6 pt-4">
          <div aria-hidden className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(219,169,86,0.35)] to-transparent" />

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-1">
              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f6f0e4]/45">
                Investment
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-gradient-gold font-heading text-[38px] leading-none">{service.price}</span>
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f6f0e4]/45">
                  {service.currency} &middot; {service.duration}
                </span>
              </div>
            </div>

            <StardustLinkButton href={service.href}>Book Now</StardustLinkButton>
          </div>
        </div>
      </div>

      {/* faint floating particles drifting across the whole card */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]">
        <span className="animate-float-slow absolute right-9 top-8 h-1 w-1 rounded-full bg-[#3fd2b0] opacity-50" />
        <span className="animate-float-slower absolute left-10 top-20 h-[3px] w-[3px] rounded-full bg-[#dba956] opacity-40" />
        <span className="animate-twinkle absolute bottom-24 right-14 h-[3px] w-[3px] rounded-full bg-[#f0cd7e] opacity-50" />
      </div>
    </article>
  );
}
