import Image from "next/image";

type Props = {
  src: string;
  alt: string;
};

/**
 * Frameless cut-out portrait: a soft light behind the head, and the
 * bottom of the photo fading into the page. Made for a photo with a
 * transparent background.
 */
export function HeroPortrait({ src, alt }: Props) {
  return (
    <div className="relative aspect-square">
      {/* soft light behind the head */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_50%_38%,rgb(255_255_255/0.14),transparent_62%)] blur-2xl"
      />
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1536px) 340px, 280px"
        loading="eager"
        className="object-contain drop-shadow-[0_20px_40px_rgb(0_0_0/0.6)]"
        style={{
          maskImage: "linear-gradient(to bottom, black 62%, transparent 98%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 62%, transparent 98%)",
        }}
      />
    </div>
  );
}
