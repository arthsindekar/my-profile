"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  /** Animate on mount instead of when scrolled into view. */
  onMount?: boolean;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Subtle fade + slide in. With "reduce motion" on, MotionConfig drops
 * the slide and only the fade remains.
 */
export function Reveal({ children, delay = 0, onMount, y = 14, className, as = "div", ...rest }: Props) {
  const Tag = motion[as];
  const target = { opacity: 1, y: 0 };
  return (
    <Tag
      {...rest}
      className={className}
      initial={{ opacity: 0, y }}
      {...(onMount
        ? { animate: target }
        : { whileInView: target, viewport: { once: true, margin: "0px 0px -80px 0px" } })}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
