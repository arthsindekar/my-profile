"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { MouseEvent } from "react";
import { cn } from "@/lib/cn";
import type { NavItem, NavKey } from "./navigation";

type Props = {
  items: NavItem[];
  active?: NavKey;
  onItemClick?: (e: MouseEvent<HTMLAnchorElement>, key: NavKey) => void;
  className?: string;
};

/**
 * Pill-shaped segmented control with a sliding active indicator.
 * Inside the condensed header (group-data-condensed) its own pill
 * background fades out, so it doesn't sit as a pill inside a pill.
 */
export function NavTabs({ items, active, onItemClick, className }: Props) {
  return (
    <nav aria-label="Primary" className={className}>
      <ul
        className={cn(
          "relative flex items-center rounded-full border border-line bg-white/[0.035] p-1",
          "shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_8px_24px_-12px_rgb(0_0_0/0.8)]",
          "transition-[background-color,border-color,box-shadow] duration-500 motion-reduce:transition-none",
          "group-data-[condensed=true]:border-transparent group-data-[condensed=true]:bg-transparent group-data-[condensed=true]:shadow-none",
        )}
      >
        {items.map((item) => {
          const isActive = item.key === active;
          return (
            <li key={item.key} className="relative">
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  aria-hidden
                  className="absolute inset-0 rounded-full border border-white/10 bg-gradient-to-b from-white/[0.16] to-white/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_4px_12px_-4px_rgb(0_0_0/0.6)]"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                >
                  {/* little glowing tick above the active tab */}
                  <span className="absolute -top-[5px] left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-white/80 shadow-[0_0_8px_2px_rgb(255_255_255/0.45)]" />
                </motion.span>
              )}
              <Link
                href={item.href}
                onClick={onItemClick ? (e) => onItemClick(e, item.key) : undefined}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative z-10 block rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 xl:px-5",
                  isActive ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
