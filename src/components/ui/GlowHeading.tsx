import { cn } from "@/lib/cn";

type Props = {
  lead: string;
  /** Rendered in the italic serif with a metallic fill. */
  emphasis: string;
  className?: string;
};

/** Big glowing headline with one italic serif word. */
export function GlowHeading({ lead, emphasis, className }: Props) {
  return (
    <h1
      className={cn(
        "text-glow text-balance font-sans font-medium tracking-[-0.045em] text-fg",
        "text-[clamp(2.125rem,4.6vw,3.625rem)] leading-[0.98]",
        className,
      )}
    >
      {lead}{" "}
      <span className="text-metal font-serif text-[1.08em] font-normal italic tracking-[-0.02em] pr-[0.06em]">
        {emphasis}
      </span>
    </h1>
  );
}
