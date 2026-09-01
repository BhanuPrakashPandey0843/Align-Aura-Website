import Link from "next/link";
import { Mail, MapPin, Clock3, ShieldCheck, Sparkles, CalendarCheck } from "lucide-react";
import { FaInstagram, FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { FadeIn } from "@/components/animations/FadeIn";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { BackToTop } from "@/components/navigation/BackToTop";
import { SectionNavLink } from "@/components/navigation/SectionNavLink";
import { buttonVariants } from "@/components/ui/Button";
import { PUBLIC_ROUTES } from "@/constants/routes";
import { PUBLIC_NAV_LINKS } from "@/constants/nav-links";
import { StarField } from "@/components/common/StarField";
import { SITE_NAME } from "@/constants/nav-links";
import { cn } from "@/lib/utils";

const CONTACT_EMAIL = "alignaurareadings@gmail.com";
const CONTACT_LOCATION = "Serving clients across North America, India, Southeast Asia & the Middle East";

const SOCIAL_LINKS = [
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/alignaura.co/" },
  { icon: FaFacebook, label: "Facebook", href: "#" },
  { icon: SiGmail, label: "Gmail", href: `mailto:${CONTACT_EMAIL}` },
];

// Same destinations as the navbar (Home, About Us, What We Offer, Vedic
// Wisdom scroll to homepage sections; Contact Us is a real route).
const COMPANY_LINKS = PUBLIC_NAV_LINKS;

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: PUBLIC_ROUTES.privacyPolicy },
  { label: "Terms of Service", href: PUBLIC_ROUTES.termsOfService },
];

const SHEEN_GRADIENT =
  "linear-gradient(90deg, var(--primary) 0%, var(--primary-light) 22%, rgba(255,255,255,0.55) 50%, var(--primary-light) 78%, var(--primary) 100%)";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      {/* Premium sheen accent */}
      <div aria-hidden className="relative z-10 h-[3px] w-full" style={{ background: SHEEN_GRADIENT }} />

      {/* Background from HeroMedia component */}
      <div className="absolute inset-0" style={{ background: "#123E3D" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgba(37,171,142,0.22),transparent_65%)]"
        />
        <div
          aria-hidden
          className="animate-glow-pulse pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_50%_105%,rgba(201,150,63,0.25),transparent_70%)]"
        />

        <StarField count={90} seed={42} className="opacity-70" />

        <div
          aria-hidden
          className="animate-float-slow pointer-events-none absolute left-[8%] top-[10%] h-40 w-40 rounded-full bg-primary/30 blur-[70px] sm:h-56 sm:w-56"
        />
        <div
          aria-hidden
          className="animate-float-slower pointer-events-none absolute bottom-[5%] right-[10%] h-44 w-44 rounded-full bg-accent/25 blur-[80px] sm:h-60 sm:w-60"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_90%_at_50%_50%,transparent_55%,rgba(0,0,0,0.28)_100%)]"
        />
      </div>

      <Container className="relative z-10 flex flex-col gap-16 py-16 sm:py-24">
        {/* Divider with subtle glow */}
        <div className="section-divider relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
        </div>

        {/* Main columns */}
        <div className="grid grid-cols-1 gap-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1.1fr]">
          {/* Brand */}
          <FadeIn className="flex max-w-sm flex-col gap-5 sm:col-span-2 lg:col-span-1">
            <Logo size="md" />
            <p className="font-heading text-[22px] leading-[1.2] tracking-wide text-white">
              Empower your soul <br className="hidden sm:block" />and spaces
            </p>
            <p className="font-sans text-[15px] leading-relaxed text-white/60">
              Vedic-rooted guidance for the spaces you live in and the self you carry
              through them.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/50 transition-all duration-300 hover:border-primary-light hover:bg-primary/10 hover:text-primary-light hover:shadow-[0_0_20px_rgba(37,171,142,0.15)]"
                >
                  <Icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden />
                </a>
              ))}
            </div>
          </FadeIn>

          {/* Company */}
          <FadeIn delay={0.05}>
            <nav aria-label="Footer — Company" className="flex flex-col gap-5">
              <h3 className="font-heading text-[15px] font-medium uppercase tracking-[0.15em] text-white/40">
                Company
              </h3>
              <ul className="flex flex-col gap-2.5">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.label}>
                    <SectionNavLink
                      link={link}
                      isActive={false}
                      className="group inline-flex items-center gap-2.5 font-sans text-[15px] font-light text-white/70 transition-all duration-300 hover:text-white"
                    >
                      <span
                        aria-hidden
                        className="h-[3px] w-[3px] shrink-0 rounded-full bg-primary/0 transition-all duration-300 group-hover:bg-primary group-hover:opacity-100"
                      />
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        {link.label}
                      </span>
                    </SectionNavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </FadeIn>

          {/* Get in touch */}
          <FadeIn delay={0.15} className="sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-5">
              <h3 className="font-heading text-[15px] font-medium uppercase tracking-[0.15em] text-white/40">
                Get in Touch
              </h3>
              <ul className="flex flex-col gap-3.5">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="group flex items-start gap-3.5 font-sans text-[14px] text-white/70 transition-all duration-300 hover:text-white"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-primary/70 transition-all duration-300 group-hover:bg-primary/20 group-hover:text-primary group-hover:shadow-[0_0_20px_rgba(37,171,142,0.1)]">
                      <Mail className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110" aria-hidden />
                    </span>
                    <span className="break-all pt-1 text-[13px] leading-relaxed">{CONTACT_EMAIL}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3.5 font-sans text-[14px] text-white/70">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-primary/70">
                    <MapPin className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="pt-1 text-[13px] leading-relaxed">{CONTACT_LOCATION}</span>
                </li>
                <li className="flex items-start gap-3.5 font-sans text-[14px] text-white/70">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-primary/70">
                    <Clock3 className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  <span className="pt-1 text-[13px] leading-relaxed">Mon–Fri, 9am–6pm</span>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>

        {/* Divider with subtle glow */}
        <div className="section-divider relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <p className="font-sans text-[13px] font-light tracking-wide text-white/40">
            &copy; {year} Align Aura Readings. All rights reserved.
          </p>

          <nav aria-label="Legal" className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-sans text-[13px] font-light tracking-wide text-white/40 transition-all duration-300 hover:text-white/70 hover:tracking-[0.05em]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <p className="hidden font-sans text-[13px] font-light tracking-[0.2em] text-white/30 sm:block">
              CRAFTED WITH INTENTION
            </p>
            <BackToTop />
          </div>
        </div>
      </Container>
    </footer>
  );
}