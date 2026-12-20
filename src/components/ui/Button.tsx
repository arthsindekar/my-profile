import Link from "next/link";
import type { ReactNode } from "react";
import { cn, isExternal } from "@/lib/cn";
import { ArrowRight, ArrowUpRight } from "./icons";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

const styles = {
  primary:
    "bg-fg text-bg shadow-[0_0_0_1px_rgb(255_255_255/0.2),0_8px_30px_-6px_rgb(255_255_255/0.25)] hover:shadow-[0_0_0_1px_rgb(255_255_255/0.3),0_10px_40px_-6px_rgb(255_255_255/0.4)]",
  secondary:
    "border border-line-strong bg-white/[0.03] text-fg hover:border-white/25 hover:bg-white/[0.06]",
};

/** Pill-shaped link button. External hrefs open in a new tab with ↗. */
export function ButtonLink({ href, children, variant = "primary", className }: Props) {
  const external = isExternal(href);
  const classes = cn(
    "group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200",
    styles[variant],
    className,
  );
  const Icon = external ? ArrowUpRight : ArrowRight;
  const icon = (
    <Icon
      width={15}
      height={15}
      className="transition-transform duration-200 group-hover:translate-x-0.5"
    />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {icon}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {icon}
    </Link>
  );
}
