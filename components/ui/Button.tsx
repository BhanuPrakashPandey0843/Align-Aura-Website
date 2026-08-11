import * as React from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Gradient aqua, soft glow, brightens + lifts on hover.
  primary: cn(
    "relative overflow-hidden text-primary-foreground",
    "bg-[linear-gradient(135deg,var(--primary)_0%,var(--primary-light)_60%,var(--mint)_100%)]",
    "shadow-[var(--shadow-glow-aqua)]",
    "hover:shadow-[0_0_0_1px_rgba(102,198,166,0.45),0_10px_36px_rgba(37,171,142,0.4)]",
    "hover:brightness-[1.06]"
  ),
  // Transparent with a gold border; fills with gold on hover.
  secondary: cn(
    "border border-accent/70 bg-transparent text-accent",
    "hover:bg-[linear-gradient(135deg,var(--accent)_0%,var(--accent-hover)_100%)] hover:text-accent-foreground hover:border-transparent",
    "hover:shadow-[var(--shadow-glow-gold)]"
  ),
  outline: cn(
    "border border-border-strong bg-transparent text-foreground",
    "hover:border-primary-light hover:text-primary-light hover:bg-primary/[0.06]"
  ),
  ghost: "bg-transparent text-foreground hover:bg-primary/[0.08]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-9 text-base",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius-button)] font-semibold font-sans tracking-wide ease-premium transition-all duration-300",
    "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          buttonVariants({ variant, size }),
          "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:active:scale-100",
          "group/btn",
          className
        )}
        {...props}
      >
        {/* Diagonal shine sweep on hover — premium "light catching glass" feel */}
        {variant === "primary" && (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.35)_50%,transparent_65%)] transition-transform duration-700 ease-out group-hover/btn:translate-x-full"
          />
        )}
        {isLoading && (
          <span
            aria-hidden
            className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          />
        )}
        <span className="relative">{children}</span>
      </button>
    );
  }
);
Button.displayName = "Button";
