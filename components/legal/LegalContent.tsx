import * as React from "react";
import { FadeIn } from "@/components/animations/FadeIn";

export interface LegalSectionData {
  id: string;
  number: string;
  title: string;
  content: React.ReactNode;
}

// Renders the numbered sections of a legal page, each as its own scroll-reveal
// block with a subtle divider between them. Section `id`s here are the same
// ids referenced by `LegalToc`, so the two stay in sync from one data array.
export function LegalSections({ sections }: { sections: LegalSectionData[] }) {
  return (
    <>
      {sections.map((section, index) => (
        <React.Fragment key={section.id}>
          {index > 0 && <div className="section-divider" aria-hidden />}
          <FadeIn>
            <section id={section.id} className="flex scroll-mt-32 flex-col gap-5 sm:scroll-mt-40">
              <div className="flex items-baseline gap-3">
                <span className="font-heading text-sm text-accent">{section.number}</span>
                <h2 className="font-heading text-[22px] leading-tight tracking-wide text-foreground sm:text-[26px]">
                  {section.title}
                </h2>
              </div>
              <div className="flex flex-col gap-4">{section.content}</div>
            </section>
          </FadeIn>
        </React.Fragment>
      ))}
    </>
  );
}

export function LegalP({ children }: { children: React.ReactNode }) {
  return <p className="max-w-[68ch] font-sans text-[15.5px] leading-[1.8] text-muted-foreground">{children}</p>;
}

export function LegalSubheading({ children }: { children: React.ReactNode }) {
  return <h3 className="font-heading text-[17px] tracking-wide text-foreground">{children}</h3>;
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item, index) => (
        <li key={index} className="flex max-w-[66ch] gap-3 font-sans text-[15.5px] leading-[1.8] text-muted-foreground">
          <span aria-hidden className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
