import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const variantClassName: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  tertiary: "btn-tertiary",
};

/**
 * Base button used across the app. Visual weight is controlled entirely
 * by `variant` — primary for the main call to action, secondary for the
 * next-most-important action, tertiary for low-emphasis actions.
 */
export function Button({ variant = "primary", className = "", children, ...props }: ButtonProps) {
  const classes = [variantClassName[variant], className].filter(Boolean).join(" ");
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
