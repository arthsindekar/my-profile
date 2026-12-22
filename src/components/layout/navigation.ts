"use client";

import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";

export type NavKey = "home" | "projects" | "experience" | "education" | "contact";

export interface NavItem {
  key: NavKey;
  label: string;
  href: string;
}

/** Element ids on the home page that each nav item tracks / scrolls to. */
const SECTION_IDS: Record<NavKey, string> = {
  home: "top",
  projects: "work",
  experience: "experience",
  education: "education",
  // the footer, which is on every page
  contact: "contact",
};
/** Must follow the order the sections appear on the home page. */
const ORDER: NavKey[] = ["home", "experience", "education", "projects", "contact"];

/** Pixels scrolled before the nav condenses into the floating pill. */
const CONDENSE_AT = 80;

function navItems(isHome: boolean): NavItem[] {
  return [
    { key: "home", label: "Home", href: "/" },
    { key: "experience", label: "Experience", href: "/#experience" },
    { key: "education", label: "Education", href: "/#education" },
    { key: "projects", label: "Projects", href: isHome ? "/#work" : "/projects" },
    // The footer is on every page, so this always scrolls in place.
    { key: "contact", label: "Contact", href: "#contact" },
  ];
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True once the page has scrolled past CONDENSE_AT. */
export function useCondensed() {
  const [condensed, setCondensed] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setCondensed(window.scrollY > CONDENSE_AT));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return condensed;
}

/** Which home-page section sits under a line 40% down the viewport. */
function sectionInView(): NavKey {
  const line = window.innerHeight * 0.4;
  let current: NavKey = "home";
  for (const key of ORDER) {
    const el = document.getElementById(SECTION_IDS[key]);
    if (!el) continue;
    // Measure from where the content starts, not the section's top
    // padding, so a short section (Education) isn't skipped over by the
    // next one's padding crossing the line first.
    const top = el.getBoundingClientRect().top + parseFloat(getComputedStyle(el).paddingTop);
    if (top <= line) current = key;
  }
  // At the very bottom the last section may never reach the line.
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  return atBottom ? ORDER[ORDER.length - 1] : current;
}

function useScrollSpy(enabled: boolean) {
  const [active, setActive] = useState<NavKey>("home");
  // While a click-triggered scroll runs, hold the clicked item so the
  // indicator doesn't flick through every section on the way.
  const lock = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const onScroll = () => {
      if (lock.current !== null) {
        window.clearTimeout(lock.current);
        lock.current = window.setTimeout(() => {
          lock.current = null;
          setActive(sectionInView());
        }, 150);
        return;
      }
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(sectionInView()));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [enabled]);

  const scrollTo = useCallback((key: NavKey) => {
    const behavior: ScrollBehavior = prefersReducedMotion() ? "instant" : "smooth";
    setActive(key);
    if (lock.current !== null) window.clearTimeout(lock.current);
    // Released 150ms after scrolling stops, or after 1s if nothing scrolls.
    lock.current = window.setTimeout(() => (lock.current = null), 1000);
    if (key === "home") {
      window.scrollTo({ top: 0, behavior });
    } else {
      document.getElementById(SECTION_IDS[key])?.scrollIntoView({ behavior, block: "start" });
    }
  }, []);

  return { active, scrollTo };
}

/**
 * Nav state shared by the desktop pill and the mobile panel:
 * - on "/", the active item follows the section in view, and clicks
 *   smooth-scroll instead of navigating;
 * - on /projects/*, "Projects" is active and items are normal links.
 */
export function useNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { active: spyActive, scrollTo } = useScrollSpy(isHome);

  const active: NavKey | undefined = isHome
    ? spyActive
    : pathname.startsWith("/projects")
      ? "projects"
      : undefined;

  /** `before` runs first (e.g. to close the mobile panel). */
  const onItemClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>, key: NavKey, before?: () => void) => {
      const modified = e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;
      // Off the home page, items navigate, except Contact: the footer is
      // on every page, so it scrolls in place there too.
      if ((!isHome && key !== "contact") || modified) {
        if (!modified) before?.();
        return; // let <Link> navigate
      }
      e.preventDefault();
      if (before) {
        before();
        // wait for the panel to unmount and unlock page scroll
        requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(key)));
      } else {
        scrollTo(key);
      }
    },
    [isHome, scrollTo],
  );

  return { items: navItems(isHome), active, onItemClick };
}

/** Items for the Suspense fallback, before the pathname is known. */
export const fallbackNavItems = navItems(false);
