"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import clsx from "clsx";

type DivProps = React.ComponentPropsWithoutRef<"div">;

type GapToken = "0" | "xs" | "sm" | "md" | "lg" | "xl";
type Align = "start" | "center" | "end" | "stretch";
type Justify = "start" | "center" | "end" | "stretch";
type Place = "start" | "center" | "end" | "stretch";

export interface GridProps extends DivProps {
    asChild?: boolean;

    cols?: 1 | 2 | 3 | 4 | 5 | 6 | 8 | 12;
    sm?: GridProps["cols"];
    md?: GridProps["cols"];
    lg?: GridProps["cols"];
    xl?: GridProps["cols"];

    minCol?: number | string;

    gap?: GapToken | number | string;
    rowGap?: GapToken | number | string;
    colGap?: GapToken | number | string;

    align?: Align;     // align-items
    justify?: Justify; // justify-items
    place?: Place;     // place-items (overrides align/justify if set)

    fullWidth?: boolean;

}

export const Grid = React.forwardRef<HTMLElement, GridProps>(function Grid(
    {
        asChild = false,
        cols,
        sm,
        md,
        lg,
        xl,
        minCol,
        gap = "md",
        rowGap,
        colGap,
        align = "stretch",
        justify = "stretch",
        place,
        className,
        style,
        fullWidth,
        ...rest
    },
    ref
) {
    const Comp = asChild ? Slot : "div";

    const gapToken = (v: GridProps["gap"]) =>
        typeof v === "string" && ["0", "xs", "sm", "md", "lg", "xl"].includes(v);
    const styleVars: React.CSSProperties & { [k: `--${string}`]: any } = {
        ...(style as any),
    };

    if (!gapToken(gap) && gap != null) styleVars["--gap"] = typeof gap === "number" ? `${gap}px` : gap;
    if (!gapToken(rowGap) && rowGap != null) styleVars["--row-gap"] = typeof rowGap === "number" ? `${rowGap}px` : rowGap;
    if (!gapToken(colGap) && colGap != null) styleVars["--col-gap"] = typeof colGap === "number" ? `${colGap}px` : colGap;

    if (minCol) {
        styleVars["--min-col"] = typeof minCol === "number" ? `${minCol}px` : String(minCol);
    }

    const classes = clsx(
        "ac-grid",
        fullWidth && "ac-w-full",
        place ? `ac-place-${place}` : [`ac-items-${align}`, `ac-justify${justify}`],
        gapToken(gap) && `ac-gap-${gap}`,
    gapToken(rowGap) && `ac-row-gap-${rowGap}`,
    gapToken(colGap) && `ac-col-gap-${colGap}`,
    minCol ? "ac-grid--auto" : [
      cols && `ac-cols-${cols}`,
      sm && `ac-sm:cols-${sm}`,
      md && `ac-md:cols-${md}`,
      lg && `ac-lg:cols-${lg}`,
      xl && `ac-xl:cols-${xl}`,
    ],
    className
    );

    
    return <Comp ref={ref as any} className={classes} style={styleVars} {...rest} />;

})
