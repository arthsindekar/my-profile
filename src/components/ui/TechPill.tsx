import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  size?: "sm" | "md";
  className?: string;
};

/** Small rounded label for tech stack items and project tags. */
export function TechPill({ children, size = "md", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white/90 font-mono font-medium text-neutral-950 shadow-[0_0_14px_rgb(255_255_255/0.12)]",
        size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-[13px]",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TagList({ tags, size = "sm", className }: { tags: string[]; size?: "sm" | "md"; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Technologies">
      {tags.map((t, i) => (
        <li key={`${t}-${i}`}>
          <TechPill size={size}>{t}</TechPill>
        </li>
      ))}
    </ul>
  );
}
