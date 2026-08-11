"use client";

import * as React from "react";
import { motion } from "motion/react";

// Wrap a grid/list of items in <FadeInStagger>, and each direct child in
// <FadeInStaggerItem> to get a tasteful, staggered reveal on scroll.
export function FadeInStagger({
  children,
  className,
  staggerChildren = 0.08,
  delayChildren = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Gap between each child's reveal, in seconds. */
  staggerChildren?: number;
  /** Delay before the first child starts, in seconds — lets a grid pick
   * up the reveal sequence after sibling elements (e.g. a heading or a
   * featured card) that already animated in ahead of it. */
  delayChildren?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function FadeInStaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      }}
    >
      {children}
    </motion.div>
  );
}
