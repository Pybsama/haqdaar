"use client";

import type { ReactNode } from "react";

export default function MainContent({ children }: { children: ReactNode }) {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="flex flex-1 flex-col"
      onFocus={({ target }) => {
        // Firefox can leave a partly visible link or button behind the sticky header.
        // Questions position their own headings and number inputs.
        if (target.matches("a:focus-visible, button:focus-visible")) {
          target.scrollIntoView?.({ block: "nearest", behavior: "instant" });
        }
      }}
    >
      {children}
    </main>
  );
}
