import { SiteHeader } from "./SiteHeader";

/**
 * The header is fixed, so a spacer the height of the expanded bar keeps
 * page content from sliding underneath it at scroll position 0.
 */
export function Navbar() {
  return (
    <>
      <div aria-hidden className="h-[88px] shrink-0 sm:h-[104px]" />
      <SiteHeader />
    </>
  );
}
