"use client";
import * as React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

export type CarouselProps = React.ComponentProps<typeof Swiper> & { items: React.ReactNode[] };
export function Carousel({ items, ...opts }: CarouselProps) {
  return <Swiper {...opts}>{items.map((n, i) => <SwiperSlide key={i}>{n}</SwiperSlide>)}</Swiper>;
}
// NOTE for consumers: they must import "swiper/css" in their app (we imported it in Storybook preview).
