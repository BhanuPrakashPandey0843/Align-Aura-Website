import Link from "next/link";
import Image from "next/image";
import { PlaceholderSection } from "@/components/sections/PlaceholderSection";
import { FadeIn } from "@/components/animations/FadeIn";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";
import aboutImage from "@/assets/aboutimg.jpg";

// Client-approved copy — do not rewrite without client sign-off.
export function AboutPreview() {
  return (
    <PlaceholderSection eyebrow="About Us" title="About Us" tint>
      <FadeIn>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div className="gradient-border relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-muted">
            <Image
              src={aboutImage}
              alt="Align Aura — Vastu and Numerology guidance"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
              We spend so much effort improving our lives: investing in wellness, refining
              routines, upgrading our habits, and working toward better health, careers, and
              relationships. Yet the spaces we live in and the numerical patterns we&rsquo;re
              born with influence us just as consistently as the choices we make.
            </p>
            <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
              Align Aura works with two long-standing Vedic sciences: Vastu Shastra, which
              studies how spatial layout and directional flow of your home/office affect daily
              experience, and Vedic Numerology or Ank Shastra, which interprets the patterns in
              your birth date. These systems come from centuries of observation in architecture,
              astronomy, and human behaviour: practical frameworks designed to help people live
              in environments that support their goals.
            </p>
            <p className="font-sans text-[17px] leading-relaxed text-muted-foreground">
              At Align Aura, we help you understand the subtle forces already influencing your
              everyday life and offer clear, actionable adjustments that strengthen the future
              you&rsquo;re working toward, backed by professional certifications and training.
            </p>
            <Link
              href={PUBLIC_ROUTES.whoWeAre}
              className={buttonVariants({ variant: "secondary", size: "md", className: "mt-2 w-fit" })}
            >
              Learn our story
            </Link>
          </div>
        </div>
      </FadeIn>
    </PlaceholderSection>
  );
}
