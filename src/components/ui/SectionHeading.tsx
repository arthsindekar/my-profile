import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  title: string;
  id?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
};

/** Small mono label above a glowing section title. */
export function SectionHeading({ eyebrow, title, id, as: Tag = "h2", className, children }: Props) {
  return (
    <div className={cn("mb-10 sm:mb-14", className)}>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">{eyebrow}</p>
      <Tag
        id={id}
        className="text-glow mt-3 text-3xl font-medium tracking-[-0.035em] text-fg sm:text-4xl"
      >
        {title}
      </Tag>
      {children && <div className="mt-4 max-w-xl text-base text-muted">{children}</div>}
    </div>
  );
}
