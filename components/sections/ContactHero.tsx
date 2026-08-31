import Image from "next/image";
import { Container } from "@/components/common/Container";
import { FadeIn } from "@/components/animations/FadeIn";
import { StarField } from "@/components/common/StarField";
import contactImage from "@/assets/contact.jpg";

export interface ContactHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

// Contact-page hero: same cosmic dark-teal scene as the shared <Hero />
// (StarField, nebula wash, floating aura blobs) so it stays visually
// consistent with the rest of the site, but swaps the generic ZodiacRing
// decoration for a framed photo — this page is the one place a real,
// specific image (not an abstract motif) makes sense.
export function ContactHero({ eyebrow, title, description }: ContactHeroProps) {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-28 lg:py-36">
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

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.3fr_0.85fr] lg:gap-12">
          {/* ============ left: copy ============ */}
          <FadeIn className="flex max-w-xl flex-col gap-7">
            {eyebrow && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
                {eyebrow}
              </span>
            )}
            <h1 className="font-heading text-[36px] leading-[1.18] tracking-wide text-foreground sm:text-[50px] lg:text-[54px]">
              {title}
            </h1>
            {description && (
              <p className="max-w-lg font-sans text-lg leading-[1.75] text-muted-foreground sm:text-[20px]">
                {description}
              </p>
            )}
          </FadeIn>

          {/* ============ right: framed photo ============ */}
          <FadeIn delay={0.12} className="relative mx-auto w-full max-w-[280px] lg:mx-0 lg:ml-auto lg:max-w-[300px]">
            {/* soft glow sitting behind the frame, on-brand with the aura
                blobs above — gives the panel a bit of lift/depth rather
                than floating flat on the page */}
            <div
              aria-hidden
              className="animate-float-slow pointer-events-none absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(ellipse_60%_60%_at_50%_40%,rgba(37,171,142,0.18),transparent_70%)] blur-2xl"
            />

            <div className="gradient-border group relative aspect-[4/5] w-full overflow-hidden rounded-[28px] bg-muted shadow-[var(--shadow-elevated)] transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-[var(--shadow-elevated-hover)]">
              <Image
                src={contactImage}
                alt="A candlelit Buddha statue — the quiet, grounded feeling Align Aura brings to every conversation"
                fill
                sizes="(max-width: 1024px) 280px, 300px"
                priority
                className="object-cover object-center transition-transform duration-700 ease-premium group-hover:scale-[1.04]"
              />
              {/* subtle brand-tinted wash so the photo reads as part of
                  the site rather than a raw stock/product shot */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(17,32,29,0)_55%,rgba(17,32,29,0.35)_100%)]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/10"
              />
            </div>
          </FadeIn>
        </div>
      </Container>

      {/* soft bottom fade into whatever section follows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background"
      />
    </section>
  );
}
