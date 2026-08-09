import Link from "next/link";
import { Mail } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { StarField } from "@/components/common/StarField";
import { Constellation } from "@/components/common/Constellation";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { PUBLIC_NAV_LINKS } from "@/constants/nav-links";
import { PUBLIC_ROUTES } from "@/constants/routes";

const CONTACT_EMAIL = "alignaurareadings@gmail.com";

const SOCIAL_LINKS = [
  { icon: FaInstagram, label: "Instagram", href: "#" },
  { icon: FaFacebook, label: "Facebook", href: "#" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-background-alt">
      {/* top gradient seam so it reads as a natural continuation of the page above */}
      <div aria-hidden className="section-divider absolute inset-x-0 top-0" />

      {/* quiet cosmic backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_15%_0%,rgba(37,171,142,0.09),transparent_60%)]"
      />
      <StarField count={36} seed={23} className="opacity-70" />
      <Constellation className="pointer-events-none absolute -right-10 -top-6 h-[260px] w-[340px] opacity-30 lg:opacity-40" />

      <Container className="relative flex flex-col gap-14 py-20">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
          {/* Brand */}
          <div className="flex max-w-sm flex-col gap-5">
            <Logo size="md" />
            <p className="font-heading text-[19px] leading-snug tracking-wide text-foreground">
              Empower your soul and spaces
            </p>
            <p className="font-sans text-[15px] leading-relaxed text-muted-foreground">
              Vedic-rooted guidance for the spaces you live in and the self you carry
              through them.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-light hover:text-primary-light hover:shadow-[var(--shadow-glow-aqua)]"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="flex flex-col gap-4">
            <h3 className="font-heading text-[18px] tracking-wide text-foreground">Explore</h3>
            <ul className="flex flex-col gap-3">
              {PUBLIC_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[15px] text-muted-foreground transition-colors hover:text-primary-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-[18px] tracking-wide text-foreground">Connect</h3>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-start gap-2 font-sans text-[15px] text-muted-foreground transition-colors hover:text-primary-light"
            >
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span className="break-all">{CONTACT_EMAIL}</span>
            </a>
            <Link
              href={PUBLIC_ROUTES.contact}
              className="font-sans text-[15px] font-semibold text-accent transition-colors hover:text-accent-hover"
            >
              Get in touch &rarr;
            </Link>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-4">
            <h3 className="font-heading text-[18px] tracking-wide text-foreground">
              Cosmic Dispatch
            </h3>
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              Occasional reflections and offerings, delivered with intention — never spam.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className="section-divider" />

        <div className="flex flex-col gap-3 font-sans text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Align Aura Readings. All rights reserved.</p>
          <p className="tracking-wide">Crafted with intention, under the stars.</p>
        </div>
      </Container>
    </footer>
  );
}
