"use client";

import { useCallback, useState } from "react";

// Generic open/close state used by the mobile nav, admin sidebar,
// modals, dialogs, and drawers.
export function useDisclosure(initial = false) {
  const [isOpen, setIsOpen] = useState(initial);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  return { isOpen, open, close, toggle };
}
