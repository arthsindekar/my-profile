import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Plus } from "./icons";

type Props = {
  children: ReactNode;
  /** `lg` for the hero, `sm` for project screenshots. */
  size?: "lg" | "sm";
  className?: string;
  contentClassName?: string;
};

/**
 * Mac-style browser window: a soft-glow bezel, a brushed-metal title bar
 * with traffic lights and a "+", and a dark content area.
 */
export function BrowserWindow({ children, size = "lg", className, contentClassName }: Props) {
  const lg = size === "lg";

  return (
    <div
      className={cn(
        "relative",
        // outer bezel
        lg
          ? "rounded-[28px] border border-white/[0.07] bg-white/[0.015] p-2 shadow-[0_0_0_1px_rgb(0_0_0/0.6),0_40px_120px_-30px_rgb(0_0_0/0.95),0_0_140px_-40px_rgb(255_255_255/0.16)] sm:p-2.5"
          : "rounded-[18px] border border-white/[0.07] bg-white/[0.015] p-1.5 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.9)]",
        className,
      )}
    >
      {/* faint light catching the top edge of the bezel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[12%] -top-px h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
      />

      <div
        className={cn(
          "relative overflow-hidden border border-white/[0.12]",
          lg ? "rounded-[20px]" : "rounded-[13px]",
        )}
      >
        {/* Title bar */}
        <div
          aria-hidden
          className={cn(
            "relative flex items-center border-b border-black/60",
            lg ? "h-10 px-4 sm:h-11 sm:px-5" : "h-7 px-3",
          )}
          style={{
            backgroundImage: [
              // horizontal sheen, brightest in the middle like brushed metal
              "linear-gradient(90deg, rgb(255 255 255 / 0) 0%, rgb(255 255 255 / 0.22) 50%, rgb(255 255 255 / 0) 100%)",
              // vertical falloff
              "linear-gradient(180deg, #6b6b70 0%, #4a4a4f 55%, #3b3b3f 100%)",
            ].join(","),
            boxShadow: "inset 0 1px 0 rgb(255 255 255 / 0.28)",
          }}
        >
          <div className={cn("flex items-center", lg ? "gap-2" : "gap-1.5")}>
            <Dot color="#ff5f57" lg={lg} />
            <Dot color="#febc2e" lg={lg} />
            <Dot color="#28c840" lg={lg} />
          </div>
          <Plus
            width={lg ? 16 : 11}
            height={lg ? 16 : 11}
            strokeWidth={1.5}
            className="ml-auto text-white/45"
          />
        </div>

        {/* Content */}
        <div
          className={cn(
            "relative bg-[linear-gradient(180deg,#171717_0%,#0f0f0f_60%,#0c0c0c_100%)]",
            contentClassName,
          )}
        >
          {/* soft glow spilling from under the title bar */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgb(255_255_255/0.06),transparent)]"
          />
          {children}
        </div>
      </div>
    </div>
  );
}

function Dot({ color, lg }: { color: string; lg: boolean }) {
  return (
    <span
      className={cn("block rounded-full", lg ? "size-3" : "size-2")}
      style={{
        backgroundColor: color,
        boxShadow: `inset 0 0 0 0.5px rgb(0 0 0 / 0.25), 0 0 6px ${color}55`,
      }}
    />
  );
}
