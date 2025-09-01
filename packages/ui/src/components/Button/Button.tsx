"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import clsx from "clsx";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Render another element (e.g., <a>) while keeping Button styles/props */
  asChild?: boolean;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      asChild = false,
      variant = "solid",
      size = "md",
      className,
      loading = false,
      disabled,
      children,
      type, // may be undefined
      ...rest
    },
    ref
  ) => {
    const Comp = asChild ? Slot : ("button" as const);
    const sizeCls = size === "sm" ? "ac-btn--sm" : size === "lg" ? "ac-btn--lg" : "ac-btn--md";
    const isDisabled = disabled || loading;

    return (
      <Comp
        // type only applies to real <button>, not Slot-><a>
        {...(!asChild ? { type: type ?? "button" } : {})}
        className={clsx("ac-btn", `ac-btn--${variant}`, sizeCls, className)}
        aria-busy={loading || undefined}
        disabled={isDisabled as any}
        ref={ref as any}
        {...(rest as any)}
      >
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";
