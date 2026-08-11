import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SelectOption } from "@/types/common";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, placeholder, id, ...props }, ref) => {
    const selectId = id ?? props.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={selectId} className="font-sans text-sm font-medium tracking-wide text-foreground/90">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            aria-invalid={Boolean(error)}
            className={cn(
              "h-12 w-full appearance-none rounded-[var(--radius-input)] border border-border bg-background-deep/70 px-4 pr-10 font-sans text-[15px] text-foreground",
              "ease-premium transition-all duration-200",
              "focus-visible:outline-none focus-visible:border-primary focus-visible:bg-background focus-visible:shadow-[0_0_0_3px_rgba(37,171,142,0.14)]",
              "disabled:cursor-not-allowed disabled:opacity-60",
              error && "border-destructive focus-visible:border-destructive focus-visible:shadow-[0_0_0_3px_rgba(193,79,63,0.14)]",
              className
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
        </div>
        {error && <p className="font-sans text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
