import { Mail } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const CONTACT_EMAIL = "alignaurareadings@gmail.com";

// Kept identical to the footer's social set so the brand presents one
// consistent set of destinations site-wide.
const SOCIAL_LINKS = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/alignaura.co/" },
  { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: SiGmail, label: "Gmail", href: `mailto:${CONTACT_EMAIL}` },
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
      <div className="mx-auto flex h-11 w-full max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="flex items-center gap-1.5 font-sans text-[13px] tracking-wide text-background/75 transition-colors hover:text-accent-hover"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden />
            <span className="hidden md:inline">{CONTACT_EMAIL}</span>
            <span className="md:hidden">Email us</span>
          </a>
        </div>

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
