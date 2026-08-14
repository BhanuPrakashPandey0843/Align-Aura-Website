import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { BackToTop } from "@/components/navigation/BackToTop";
import { LegalHero } from "@/components/legal/LegalHero";
import { LegalToc, type LegalTocItem } from "@/components/legal/LegalToc";
import { PUBLIC_ROUTES } from "@/constants/routes";

export interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  tocItems: LegalTocItem[];
  children: React.ReactNode;
}

// Shared shell for the Privacy Policy and Terms of Service pages: hero header,
// sticky table of contents on desktop, a readable content column, and a
// closing contact + back-to-top strip. Kept intentionally generic so both
// pages compose it the same way and never drift apart visually.
export function LegalPageLayout({
  eyebrow,
  title,
  description,
  lastUpdated,
  tocItems,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <LegalHero eyebrow={eyebrow} title={title} description={description} lastUpdated={lastUpdated} />

      <Container className="pb-24 pt-14 sm:pb-32 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-16 xl:grid-cols-[260px_1fr]">
          <LegalToc items={tocItems} />

          <div className="flex min-w-0 flex-col gap-14">
            {children}

            <div className="flex flex-col items-start gap-5 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                Have a question about this page?{" "}
                <Link
                  href={PUBLIC_ROUTES.contact}
                  className="font-medium text-primary-light underline-offset-4 transition-colors hover:underline"
                >
                  Get in touch
                </Link>
                .
              </p>
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-muted-foreground/70">
                  Back to top
                </span>
                <BackToTop />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
