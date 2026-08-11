import Image from "next/image";
import { cn } from "@/lib/utils";
import logoImage from "@/assets/align-removebg-preview.png";

export interface HeroMediaProps {
  /** Path to the brand video once it exists, e.g. "/assets/videos/alignaura-intro.mp4". */
  videoSrc?: string;
  /** Poster image shown before the video loads / for prefers-reduced-motion. */
  posterSrc?: string;
  className?: string;
}

export function HeroMedia({ videoSrc, posterSrc, className }: HeroMediaProps) {
  return (
    <div className={cn("relative w-full bg-transparent", className)}>
      {videoSrc ? (
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={posterSrc}
          aria-label="Align Aura brand video"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      ) : (
        <div className="flex items-center justify-center p-0">
          <Image
            src={logoImage}
            alt="Align Aura"
            priority
            width={700}
            height={700}
            className="h-auto w-full max-w-[480px] animate-[spin_60s_linear_infinite] object-contain drop-shadow-[0_10px_18px_rgba(17,32,29,0.04)] sm:max-w-[520px]"
          />
        </div>
      )}
    </div>
  );
}