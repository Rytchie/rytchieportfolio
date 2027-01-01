"use client";

import type { ReactNode } from "react";

export default function MenuTrigger({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-controls="menu-overlay"
      aria-expanded="false"
      data-action="open-menu"
    >
      {children}
    </button>
  );
}

export function MenuCloseButton({ children }: { children: ReactNode }) {
  return (
    <button
      type="button"
      className="icon-button"
      aria-label="Close menu"
      data-action="close-menu"
    >
      {children}
    </button>
  );
}
