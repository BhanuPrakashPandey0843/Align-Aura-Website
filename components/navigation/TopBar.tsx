import Link from "next/link";
import { Mail, Phone, Sparkles } from "lucide-react";
import { FaInstagram, FaFacebook, FaPinterest } from "react-icons/fa";
import { PUBLIC_ROUTES } from "@/constants/routes";

const CONTACT_EMAIL = "alignaurareadings@gmail.com";
const CONTACT_PHONE = "+1 (000) 000-0000";

// Kept identical to the footer's social set so the brand presents one
// consistent set of destinations site-wide.
const SOCIAL_LINKS = [
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: FaPinterest, label: "Pinterest", href: "#" },
];

// Thin, intentional line above the main navbar — a quiet premium detail
// (not a basic border) carrying quick contact info, a promo line, and
// social links. Built from the brand's own aqua tokens (--primary /
// --primary-light) with a soft white bleed through the center, so it
// reads as a deliberate satin-sheen accent band rather than a flat bar
// or a new color.
export function TopBar() {
  return (
    <div
      className="relative hidden w-full text-background shadow-[0_1px_0_rgba(255,255,255,0.18)_inset] sm:block"
      style={{
        background:
          "linear-gradient(90deg, var(--primary) 0%, var(--primary-light) 22%, rgba(255,255,255,0.34) 50%, var(--primary-light) 78%, var(--primary) 100%)",
      }}
    >
      <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <div className="flex items-center gap-5">
          <a
            href={`tel:${CONTACT_PHONE.replace(/[^+\d]/g, "")}`}
            className="hidden items-center gap-1.5 font-sans text-[12px] tracking-wide text-background/75 transition-colors hover:text-accent-hover lg:flex"
          >
            <Phone className="h-3 w-3" aria-hidden />
            {CONTACT_PHONE}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-1.5 font-sans text-[12px] tracking-wide text-background/75 transition-colors hover:text-accent-hover"
          >
            <Mail className="h-3 w-3" aria-hidden />
            <span className="hidden md:inline">{CONTACT_EMAIL}</span>
            <span className="md:hidden">Email us</span>
          </a>
        </div>

        <Link
          href={PUBLIC_ROUTES.contact}
          className="hidden items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-hover transition-opacity hover:opacity-80 md:flex"
        >
          <Sparkles className="h-3 w-3" aria-hidden />
          Free 15-Minute Discovery Call — Book This Week
          <Sparkles className="h-3 w-3" aria-hidden />
        </Link>

        <div className="flex items-center gap-3.5">
          {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-background/70 transition-colors hover:text-accent-hover"
            >
              <Icon className="h-3 w-3" aria-hidden />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
