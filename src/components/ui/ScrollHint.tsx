"use client";

import { motion } from "motion/react";
import { ArrowDown } from "./icons";

/** Small bobbing arrow that jumps to the next section. */
export function ScrollHint({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:text-fg"
    >
      <motion.span
        className="block"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown width={22} height={22} strokeWidth={1.25} />
      </motion.span>
    </a>
  );
}
