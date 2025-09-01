"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import clsx from "clsx";

/* Base props for polymorphic pieces */
type DivProps = React.ComponentPropsWithoutRef<"div">;
type HeadingTag = "h2" | "h3" | "h4" | "h5" | "h6";

export interface CardProps extends DivProps {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "tertiary";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/** Optional context if you want children to react to size/variant later */
const CardCtx = React.createContext<{ size: CardProps["size"]; variant: CardProps["variant"] } | null>(null);
export const useCard = () => React.useContext(CardCtx);

const CardRoot = React.forwardRef<HTMLElement, CardProps>(
  ({ asChild = false, variant = "primary", size = "md", className, loading = false, children, ...rest }, ref) => {
    const Comp = asChild ? Slot : "div";
    const sizeCls = size === "sm" ? "ac-card--sm" : size === "lg" ? "ac-card--lg" : "ac-card--md";
    return (
      <CardCtx.Provider value={{ size, variant }}>
        <Comp
          ref={ref as any}
          className={clsx("ac-card", `ac-card--${variant}`, sizeCls, className)}
          aria-busy={loading || undefined}
          {...rest}
        >
          {children}
        </Comp>
      </CardCtx.Provider>
    );
  }
);
CardRoot.displayName = "Card";

/* Subcomponents */
export interface CardSectionProps extends DivProps { asChild?: boolean; }

const CardBody = React.forwardRef<HTMLElement, CardSectionProps>(
  ({ asChild = false, className, ...rest }, ref) => {
    const Comp = asChild ? Slot : "div";
    return <Comp ref={ref as any} className={clsx("ac-card__body", className)} {...rest} />;
  }
);
CardBody.displayName = "Card.Body";

const CardFooter = React.forwardRef<HTMLElement, CardSectionProps>(
  ({ asChild = false, className, ...rest }, ref) => {
    const Comp = asChild ? Slot : "div";
    return <Comp ref={ref as any} className={clsx("ac-card__footer", className)} {...rest} />;
  }
);
CardFooter.displayName = "Card.Footer";

export interface CardHeadingProps extends React.ComponentPropsWithoutRef<"h3"> {
  asChild?: boolean;
  as?: HeadingTag; // change heading level without losing semantics
}
const CardHeading = React.forwardRef<HTMLElement, CardHeadingProps>(
  ({ asChild = false, as = "h3", className, ...rest }, ref) => {
    const Comp: any = asChild ? Slot : as;
    return <Comp ref={ref as any} className={clsx("ac-card__heading", className)} {...rest} />;
  }
);
CardHeading.displayName = "Card.Heading";

/* Combine into a compound component (and also export parts individually if you like) */
export const Card = Object.assign(CardRoot, {
  Heading: CardHeading,
  Body: CardBody,
  Footer: CardFooter,
});
