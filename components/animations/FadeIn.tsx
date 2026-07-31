"use client";

import * as React from "react";
import { motion } from "motion/react";

export interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}

// Simple scroll-in fade/slide wrapper for section content. Keeps motion
// concerns out of individual section components.
export function FadeIn({ children, delay = 0, className, y = 16 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
