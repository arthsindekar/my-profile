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
        "inline-flex items-center rounded-full border border-line bg-white/[0.03] font-mono text-muted",
        size === "sm" ? "px-2.5 py-0.5 text-[11px]" : "px-3 py-1 text-xs",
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
