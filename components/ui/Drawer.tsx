"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  side?: "left" | "right";
  children: React.ReactNode;
  className?: string;
}

// Slide-in panel used for the mobile nav, mobile admin sidebar, and any
// future filter/detail panels.
export function Drawer({
  isOpen,
  onClose,
  title,
  side = "left",
  children,
  className,
}: DrawerProps) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50" aria-hidden={!isOpen}>
          <motion.button
            type="button"
            aria-label="Close drawer"
            onClick={onClose}
            className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={cn(
              "absolute top-0 h-full w-72 max-w-[85vw] border-l border-border bg-background-alt/95 p-6 shadow-[0_14px_40px_rgba(4,16,14,0.5)] backdrop-blur-xl",
              side === "left" ? "left-0 rounded-r-[20px] border-l-0 border-r" : "right-0 rounded-l-[20px]",
              className
            )}
            initial={{ x: side === "left" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: side === "left" ? "-100%" : "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 260 }}
          >
            {title && <h2 className="mb-4 font-heading text-lg text-foreground">{title}</h2>}
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
