type Props = {
  role: string;
  start: string;
};

/**
 * "● Open to [role] · [start]" pill with a softly pulsing green dot.
 * Desktop: one line. Phones: the date sits neatly under the role
 * instead of wrapping mid-phrase.
 */
export function AvailabilityBadge({ role, start }: Props) {
  return (
    <p className="inline-flex max-w-full items-baseline gap-3.5 rounded-2xl border border-line-strong bg-white/[0.045] px-5 py-3 text-[15px] leading-snug shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_0_24px_-8px_rgb(255_255_255/0.15)] sm:rounded-full sm:py-2.5 sm:pr-6 sm:text-lg">
      <span aria-hidden className="relative flex size-3 shrink-0 -translate-y-px">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#28c840] opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex size-3 rounded-full bg-[#28c840] shadow-[0_0_12px_3px_rgb(40_200_64/0.6)]" />
      </span>
      <span className="flex flex-col sm:block">
        <span className="font-medium text-fg">Open to {role}</span>
        <span aria-hidden className="mx-2.5 hidden text-subtle sm:inline">
          ·
        </span>
        <span className="sr-only">, starting </span>
        <span className="text-muted sm:whitespace-nowrap">{start}</span>
      </span>
    </p>
  );
}
