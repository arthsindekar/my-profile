type Props = {
  role: string;
  start: string;
};

/**
 * Small "● Open to [role] · [start]" pill with a softly pulsing green dot.
 * Desktop: one line. Phones: the date sits under the role instead of
 * wrapping mid-phrase. Centre it from the parent.
 */
export function AvailabilityBadge({ role, start }: Props) {
  return (
    <p className="inline-flex max-w-full items-baseline gap-2.5 rounded-2xl border border-line-strong bg-white/[0.045] px-4 py-2.5 text-sm leading-snug shadow-[inset_0_1px_0_rgb(255_255_255/0.07),0_0_22px_-8px_rgb(255_255_255/0.15)] sm:text-[15px] md:gap-3 md:rounded-full md:px-5 md:py-2 md:whitespace-nowrap md:text-base">
      <span aria-hidden className="relative flex size-2.5 shrink-0 -translate-y-px">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#28c840] opacity-60 motion-reduce:hidden" />
        <span className="relative inline-flex size-2.5 rounded-full bg-[#28c840] shadow-[0_0_10px_2px_rgb(40_200_64/0.6)]" />
      </span>
      <span className="flex flex-col text-center md:block md:text-left">
        <span className="font-medium text-fg">Open to {role}</span>
        <span aria-hidden className="mx-2 hidden text-subtle md:inline">
          ·
        </span>
        <span className="sr-only">, starting </span>
        <span className="text-muted">{start}</span>
      </span>
    </p>
  );
}
