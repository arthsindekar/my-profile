"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Close, Menu, socialIcons } from "@/components/ui/icons";
import type { NavItem, NavKey } from "./navigation";

type Props = {
  items: NavItem[];
  active?: NavKey;
  onItemClick?: (e: MouseEvent<HTMLAnchorElement>, key: NavKey, before?: () => void) => void;
  className?: string;
};

const subscribe = () => () => {};

/** Menu button + slide-out side panel for small screens. */
export function MobileNav({ items, active, onItemClick, className }: Props) {
  const [open, setOpen] = useState(false);
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const button = buttonRef.current;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      // keep Tab focus inside the panel
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <div className={className}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open menu"
        onClick={() => setOpen(true)}
        className="grid size-10 place-items-center rounded-full border border-line bg-white/[0.035] text-fg transition-colors hover:border-line-strong"
      >
        <Menu width={18} height={18} />
      </button>

      {/* Portalled to <body>: the condensed header's backdrop-filter would
          otherwise trap this fixed panel inside the pill. */}
      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  key="overlay"
                  aria-hidden
                  onClick={close}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                />
                <motion.div
                  key="panel"
                  ref={panelRef}
                  id={panelId}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Site menu"
                  initial={{ x: "100%", opacity: 0.6 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: "100%", opacity: 0.6 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed inset-y-0 right-0 z-[61] flex w-[86vw] max-w-sm flex-col border-l border-white/10 bg-[#0e0e0e]/90 px-6 pt-6 pb-8 shadow-[-30px_0_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-2xl"
                >
                  <div className="flex items-center justify-between">
                    <div className="leading-tight">
                      <p className="text-[15px] font-semibold tracking-tight text-fg">{profile.name}</p>
                      <p className="text-xs text-muted">{profile.role}</p>
                    </div>
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={close}
                      aria-label="Close menu"
                      className="grid size-10 place-items-center rounded-full border border-line text-fg transition-colors hover:border-line-strong"
                    >
                      <Close width={18} height={18} />
                    </button>
                  </div>

                  <nav aria-label="Primary" className="mt-14">
                    <ul className="space-y-1">
                      {items.map((item, i) => {
                        const isActive = item.key === active;
                        return (
                          <li key={item.key}>
                            <Link
                              href={item.href}
                              aria-current={isActive ? "page" : undefined}
                              onClick={(e) =>
                                onItemClick ? onItemClick(e, item.key, close) : close()
                              }
                              className={cn(
                                "group flex items-baseline gap-4 rounded-xl py-2.5 transition-colors",
                                isActive ? "text-fg" : "text-muted hover:text-fg",
                              )}
                            >
                              <span className="w-6 font-mono text-xs text-subtle">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span
                                className={cn(
                                  "text-3xl font-medium tracking-[-0.03em]",
                                  isActive && "text-glow",
                                )}
                              >
                                {item.label}
                              </span>
                              {isActive && (
                                <span
                                  aria-hidden
                                  className="size-1.5 -translate-y-1 rounded-full bg-white shadow-[0_0_8px_2px_rgb(255_255_255/0.5)]"
                                />
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </nav>

                  <div className="mt-auto">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Elsewhere</p>
                    <ul className="mt-3 border-t border-line">
                      {profile.socials.map((s) => {
                        const Icon = socialIcons[s.icon];
                        return (
                          <li key={s.href} className="border-b border-line">
                            <ExternalLink
                              href={s.href}
                              onClick={close}
                              className="flex w-full items-center gap-3 py-3.5 text-[15px] font-medium text-fg/90 hover:text-fg"
                            >
                              <Icon width={16} height={16} className="text-muted" />
                              <span className="flex-1">{s.label}</span>
                            </ExternalLink>
                          </li>
                        );
                      })}
                    </ul>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-5 inline-block text-sm text-muted transition-colors hover:text-fg"
                    >
                      {profile.email}
                    </a>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
}
