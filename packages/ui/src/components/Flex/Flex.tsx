"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import clsx from "clsx";

type DivProps = React.ComponentPropsWithoutRef<"div">;

type Justify = "start" | "center" | "end" | "between" | "around" | "evenly";
type Align = "start" | "center" | "end" | "stretch" | "baseline";
type Direction = "row" | "column";
type GapToken = "0" | "xs" | "sm" | "md" | "lg" | "xl";

export interface FlexProps extends DivProps {
  asChild?: boolean;               // render as <section>, <nav>, etc.
  inline?: boolean;                // inline-flex
  fullWidth?: boolean;             // width: 100%
  direction?: Direction;           // default: row
  justify?: Justify;               // default: start
  align?: Align;                   // default: stretch
  wrap?: boolean;                  // flex-wrap: wrap
  gap?: GapToken | number | string; // tokens OR any CSS length (e.g. 12, "1rem")
  pad?: "none" | "sm" | "md" | "lg"; // optional inner padding for “section” use
}

export const Flex = React.forwardRef<HTMLElement, FlexProps>(function Flex(
  {
    asChild = false,
    inline = false,
    fullWidth = false,
    direction = "row",
    justify = "start",
    align = "stretch",
    wrap = false,
    gap = "md",
    pad = "none",
    className,
    style,
    children,
    ...rest
  },
  ref
) {
  const Comp = asChild ? Slot : "div";

  // If gap is a token, we use a class; if it's a number/length, we set the CSS var directly.
  const isTokenGap = typeof gap === "string" && ["0", "xs", "sm", "md", "lg", "xl"].includes(gap);
  const styleWithGap = !isTokenGap
    ? ({ "--gap": typeof gap === "number" ? `${gap}px` : String(gap), ...style } as React.CSSProperties & { ["--gap"]?: string })
    : style;

  return (
    <Comp
      ref={ref as any}
      className={clsx(
        "ac-flex",
        inline && "ac-flex--inline",
        fullWidth && "ac-w-full",
        direction === "row" ? "ac-row" : "ac-col",
        wrap && "ac-wrap",
        `ac-justify-${justify}`,
        `ac-items-${align}`,
        isTokenGap && `ac-gap-${gap}`,
        pad !== "none" && `ac-pad-${pad}`,
        className
      )}
      style={styleWithGap}
      {...rest}
    >
      {children}
    </Comp>
  );
});
