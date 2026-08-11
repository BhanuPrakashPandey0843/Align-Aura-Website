import { Quote } from "lucide-react";

type Block =
  | { type: "heading"; text: string }
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "paragraph"; text: string };

function parseContent(content: string): Block[] {
  return content
    .split(/\n\s*\n/)
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((block): Block => {
      if (block.startsWith("## ")) {
        return { type: "heading", text: block.replace(/^##\s+/, "") };
      }
      if (block.startsWith("> ")) {
        return { type: "quote", text: block.replace(/^>\s+/, "") };
      }
      const lines = block.split("\n").map((line) => line.trim());
      if (lines.every((line) => line.startsWith("- "))) {
        return { type: "list", items: lines.map((line) => line.replace(/^-\s+/, "")) };
      }
      return { type: "paragraph", text: block.replace(/\n/g, " ") };
    });
}

// Renders an article's markup as calm, readable editorial typography —
// generous line height, a measured max width, and a distinct treatment
// for subheadings / pull quotes / tip lists so long-form content stays
// scannable rather than a wall of text (see AGENTS spec §23).
export function ArticleContent({ content }: { content: string }) {
  const blocks = parseContent(content);

  return (
    <div className="flex flex-col gap-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2 key={i} className="mt-4 font-heading text-[24px] leading-tight tracking-wide text-foreground sm:text-[27px]">
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote
                key={i}
                className="relative my-2 flex flex-col gap-3 rounded-[20px] border border-accent/20 bg-primary/[0.04] px-7 py-8 sm:px-10"
              >
                <Quote className="h-6 w-6 text-accent/60" aria-hidden />
                <p className="font-serif text-[22px] italic leading-relaxed text-foreground sm:text-[25px]">
                  {block.text}
                </p>
              </blockquote>
            );
          case "list":
            return (
              <ul key={i} className="flex flex-col gap-3 rounded-[16px] bg-muted/60 p-6 sm:p-7">
                {block.items.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 font-sans text-[16px] leading-relaxed text-foreground">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "paragraph":
          default:
            return (
              <p key={i} className="max-w-[68ch] font-sans text-[17px] leading-[1.85] text-muted-foreground">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
