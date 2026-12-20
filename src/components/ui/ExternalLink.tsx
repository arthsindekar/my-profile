import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "./icons";

type Props = ComponentPropsWithoutRef<"a"> & {
  href: string;
  /** Show the ↗ arrow after the label (default true). */
  arrow?: boolean;
};

/** A link that opens in a new tab, with a ↗ and a screen-reader hint. */
export function ExternalLink({ href, arrow = true, className, children, ...rest }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex items-center gap-1 transition-colors duration-200",
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && (
        <ArrowUpRight
          width={14}
          height={14}
          className="opacity-70 transition-transform duration-200 ease-out group-hover:-translate-y-px group-hover:translate-x-px group-hover:opacity-100"
        />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
