import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  /** Override the label's default text color — for use on non-standard (e.g. dark) surfaces. */
  labelClassName?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, rows = 5, labelClassName, ...props }, ref) => {
    const textareaId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className={cn("font-sans text-sm font-medium tracking-wide text-foreground/90", labelClassName)}
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={Boolean(error)}
          className={cn(
            "w-full resize-y rounded-[var(--radius-input)] border border-border bg-background-deep/70 px-4 py-3 font-sans text-[15px] text-foreground",
            "placeholder:text-muted-foreground/60",
            "ease-premium transition-all duration-200",
            "focus-visible:outline-none focus-visible:border-primary focus-visible:bg-background focus-visible:shadow-[0_0_0_3px_rgba(37,171,142,0.14)]",
            "disabled:cursor-not-allowed disabled:opacity-60",
            error && "border-destructive focus-visible:border-destructive focus-visible:shadow-[0_0_0_3px_rgba(193,79,63,0.14)]",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="font-sans text-xs text-destructive">{error}</p>
        ) : hint ? (
          <p className="font-sans text-xs text-muted-foreground">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
