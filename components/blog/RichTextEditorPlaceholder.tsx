import { cn } from "@/lib/utils";

export interface RichTextEditorPlaceholderProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

// Placeholder for the future rich text editor (e.g. Tiptap, Lexical).
// Renders a plain textarea for now so the Blog Form is fully usable while
// the real editor is integrated later — swap the internals without
// changing the BlogForm's API.
export function RichTextEditorPlaceholder({
  value,
  onChange,
  className,
}: RichTextEditorPlaceholderProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor="content" className="text-sm font-medium">
        Content
      </label>
      <div className="rounded-lg border border-border">
        <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-xs text-muted-foreground">
          Rich text toolbar placeholder — bold, italic, headings, links, lists
        </div>
        <textarea
          id="content"
          name="content"
          rows={12}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write the post content…"
          className="w-full resize-y bg-transparent px-3.5 py-3 text-sm placeholder:text-muted-foreground focus-visible:outline-none"
        />
      </div>
    </div>
  );
}
