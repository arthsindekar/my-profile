"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { cn } from "@/lib/cn";
import { Plus } from "./icons";

type Props = {
  title: string;
  subtitle: string;
  meta: string;
  bullets?: string[];
  size?: "md" | "sm";
};

/**
 * One line per entry (title · subtitle · dates). If it has bullets, the
 * whole row is a button that expands to reveal them.
 */
export function ExpandableRow({ title, subtitle, meta, bullets, size = "md" }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const expandable = !!bullets?.length;
  const sm = size === "sm";

  const line = (
    <>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
        <span className={cn("text-glow font-medium tracking-tight text-fg", sm ? "text-base sm:text-lg" : "text-lg sm:text-xl")}>
          {title}
        </span>
        <span className={cn("text-fg/90", sm ? "text-[15px] sm:text-base" : "text-base sm:text-[17px]")}>{subtitle}</span>
      </span>
      <span className="shrink-0 font-mono text-xs text-subtle tabular-nums">{meta}</span>
      <span
        aria-hidden
        className={cn(
          "grid size-6 shrink-0 place-items-center rounded-full border border-line text-muted transition-all duration-300",
          expandable ? "group-hover:border-line-strong group-hover:text-fg" : "invisible",
          open && "rotate-45 text-fg",
        )}
      >
        <Plus width={12} height={12} />
      </span>
    </>
  );

  const rowClasses = cn(
    "group flex w-full items-center gap-4 text-left",
    sm ? "py-4" : "py-5",
  );

  return (
    <div className="border-b border-line">
      {expandable ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className={cn(rowClasses, "cursor-pointer rounded-sm")}
        >
          {line}
        </button>
      ) : (
        <div className={rowClasses}>{line}</div>
      )}

      {expandable && (
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              key="panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className={cn("space-y-2.5 pb-6 pr-10", sm ? "text-[15px] sm:text-base" : "text-base sm:text-[17px]")}>
                {bullets!.map((b, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-fg/95">
                    <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-fg/70" />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
