import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/**
 * Rounded, softly-shadowed surface used for panels, stat tiles, and
 * lesson cards throughout the app. Padding and interaction states are
 * left to the caller so this stays usable in many contexts.
 */
export function Card({ className = "", children, ...props }: CardProps) {
  return (
    <div className={["panel-card", className].filter(Boolean).join(" ")} {...props}>
      {children}
    </div>
  );
}
