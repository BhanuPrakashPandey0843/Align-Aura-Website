"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LegalTocItem {
  id: string;
  title: string;
}

// Shared table-of-contents for the legal pages. Desktop renders a sticky
// left-column list with an active-section indicator; below `lg` it collapses
// into a single tappable "On this page" bar that expands into a short list.
// Both variants share one IntersectionObserver-driven active section so they
// never disagree with each other.
export function LegalToc({ items }: { items: LegalTocItem[] }) {
  const [activeId, setActiveId] = React.useState(items[0]?.id);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const elements = items
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        const topmost = visible.reduce((closest, entry) =>
          entry.boundingClientRect.top < closest.boundingClientRect.top ? entry : closest
        );
        setActiveId(topmost.target.id);
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const activeTitle = items.find((item) => item.id === activeId)?.title ?? items[0]?.title;

  const handleSelect = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <div>
      {/* Desktop — sticky sidebar navigation */}
      <nav aria-label="Table of contents" className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
        <span className="mb-4 block font-sans text-xs font-semibold uppercase tracking-[0.24em] text-accent">
          On this page
        </span>
        <ul className="flex flex-col gap-0.5 border-l border-border">
          {items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => handleSelect(item.id)}
                  className={cn(
                    "-ml-px block border-l-2 py-1.5 pl-4 font-sans text-[13.5px] leading-snug transition-all duration-300 ease-premium",
                    isActive
                      ? "border-primary font-medium text-primary-light"
                      : "border-transparent text-muted-foreground hover:border-border-strong hover:text-foreground"
                  )}
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Mobile / tablet — collapsible "on this page" panel */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-expanded={mobileOpen}
          aria-controls="legal-toc-mobile-panel"
          className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-card)] border border-border bg-card px-5 py-4 shadow-[var(--shadow-elevated)] transition-shadow duration-300 hover:shadow-[var(--shadow-elevated-hover)]"
        >
          <span className="flex flex-col items-start gap-0.5 text-left">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              On this page
            </span>
            <span className="font-sans text-[14px] font-medium text-foreground">{activeTitle}</span>
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-accent transition-transform duration-300",
              mobileOpen && "rotate-180"
            )}
            aria-hidden
          />
        </button>

        <div
          id="legal-toc-mobile-panel"
          className={cn(
            "grid overflow-hidden transition-all duration-300 ease-premium",
            mobileOpen ? "mt-2 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <ul className="min-h-0 divide-y divide-border overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--shadow-elevated)]">
            {items.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => handleSelect(item.id)}
                    className={cn(
                      "block px-5 py-3 font-sans text-[14px] transition-colors duration-200",
                      isActive ? "bg-primary/5 font-medium text-primary-light" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
