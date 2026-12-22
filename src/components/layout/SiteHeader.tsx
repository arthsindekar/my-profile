"use client";

import Link from "next/link";
import { preloadFeatures } from "motion/react";
import { Suspense, useEffect } from "react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { MobileNav } from "./MobileNav";
import { NavTabs } from "./NavTabs";
import { fallbackNavItems, useCondensed, useNavigation } from "./navigation";
import { SocialLinks } from "./SocialLinks";

/**
 * Fixed header. At the top of the page it is a full-width bar; after
 * ~80px it condenses into a centred, frosted floating pill.
 * Below "lg" everything collapses into a menu button + side panel.
 */
export function SiteHeader() {
  const condensed = useCondensed();

  useEffect(() => {
    // Layout-animation code loads lazily; fetch it now so the first
    // indicator slide isn't skipped.
    void preloadFeatures();
  }, []);

  return (
    <header
      data-condensed={condensed}
      className={cn(
        "group fixed inset-x-0 top-0 z-50 px-0",
        "transition-[padding] duration-500 ease-out-soft motion-reduce:transition-none",
        "data-[condensed=true]:px-3 sm:data-[condensed=true]:px-4",
      )}
    >
      <div
        className={cn(
          "mx-auto grid h-[88px] max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 rounded-full border border-transparent px-5 sm:h-[104px] sm:px-8",
          "transition-[max-width,height,margin,padding,background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-out-soft motion-reduce:transition-none",
          "group-data-[condensed=true]:mt-3 group-data-[condensed=true]:h-14 sm:group-data-[condensed=true]:h-14 group-data-[condensed=true]:max-w-5xl group-data-[condensed=true]:border-white/10 group-data-[condensed=true]:bg-[#101010]/70 group-data-[condensed=true]:backdrop-blur-xl",
          "group-data-[condensed=true]:pl-5 group-data-[condensed=true]:pr-2 sm:group-data-[condensed=true]:pl-5 sm:group-data-[condensed=true]:pr-2 lg:group-data-[condensed=true]:pr-5",
          "group-data-[condensed=true]:shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_12px_40px_-12px_rgb(0_0_0/0.9)]",
        )}
      >
        <Link href="/" className="col-start-1 row-start-1 w-fit justify-self-start rounded-md leading-tight">
          <span className="text-glow block text-[22px] font-semibold tracking-tight text-fg sm:text-[26px]">
            {profile.name}
          </span>
          <span
            className={cn(
              "mt-0.5 block max-h-7 overflow-hidden text-[15px] font-medium text-fg/90 sm:text-[17px]",
              "transition-[max-height,opacity] duration-500 ease-out-soft motion-reduce:transition-none",
              "group-data-[condensed=true]:max-h-0 group-data-[condensed=true]:opacity-0",
            )}
          >
            {profile.role}
          </span>
        </Link>

        {/* usePathname needs a Suspense boundary when a route's params
            aren't known at build time (Cache Components). */}
        <Suspense fallback={<NavControlsView />}>
          <NavControls />
        </Suspense>

        <SocialLinks className="col-start-3 row-start-1 hidden justify-self-end lg:flex" />
      </div>
    </header>
  );
}

function NavControls() {
  const { items, active, onItemClick } = useNavigation();
  return <NavControlsView items={items} active={active} onItemClick={onItemClick} />;
}

function NavControlsView({
  items = fallbackNavItems,
  active,
  onItemClick,
}: Partial<ReturnType<typeof useNavigation>>) {
  return (
    <>
      <NavTabs
        items={items}
        active={active}
        onItemClick={onItemClick}
        className="col-start-2 row-start-1 hidden lg:block"
      />
      <MobileNav
        items={items}
        active={active}
        onItemClick={onItemClick}
        className="col-start-3 row-start-1 justify-self-end lg:hidden"
      />
    </>
  );
}
