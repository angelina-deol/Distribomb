import type { HTMLAttributes, ReactNode } from "react";

type BadgeTone = "primary" | "gold" | "muted";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  children: ReactNode;
}

const toneClassName: Record<BadgeTone, string> = {
  primary: "bg-primary/10 text-primary",
  gold: "bg-[color:var(--gold)]/20 text-[color:var(--gold)]",
  muted: "bg-muted text-muted-foreground",
};

/**
 * Small uppercase pill used for status labels (e.g. "New", "In Progress",
 * "Interactive systems playground").
 */
export function Badge({ tone = "primary", className = "", children, ...props }: BadgeProps) {
  const classes = ["badge-pill", toneClassName[tone], className].filter(Boolean).join(" ");
  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
