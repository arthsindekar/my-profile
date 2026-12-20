import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { socialIcons } from "@/components/ui/icons";

type Props = {
  /** `text`: "GitHub ↗" labels. `icon`: round icon-only buttons. */
  variant?: "text" | "icon";
  className?: string;
};

export function SocialLinks({ variant = "text", className }: Props) {
  return (
    <ul className={cn("flex items-center", variant === "text" ? "gap-6" : "gap-2", className)}>
      {profile.socials.map((s) => {
        const Icon = socialIcons[s.icon];
        return (
          <li key={s.href}>
            {variant === "text" ? (
              <ExternalLink
                href={s.href}
                className="text-sm font-medium text-fg/90 hover:text-fg"
              >
                {s.label}
              </ExternalLink>
            ) : (
              <ExternalLink
                href={s.href}
                arrow={false}
                aria-label={s.ariaLabel}
                className="size-10 justify-center rounded-full border border-line text-muted hover:border-line-strong hover:text-fg"
              >
                <Icon width={16} height={16} />
              </ExternalLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
