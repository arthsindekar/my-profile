import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container size="narrow" className="flex flex-col items-start pt-24 sm:pt-32">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">404</p>
      <h1 className="text-glow mt-3 text-4xl font-medium tracking-[-0.04em] text-fg sm:text-5xl">
        This page doesn&apos;t{" "}
        <span className="text-metal font-serif font-normal italic">exist.</span>
      </h1>
      <p className="mt-4 text-lg text-muted">It may have moved, or the link might be wrong.</p>
      <ButtonLink href="/" className="mt-10">
        Back home
      </ButtonLink>
    </Container>
  );
}
