/** Fixed vignette + grain behind every page. Purely decorative. */
export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      <div className="bg-vignette absolute inset-0" />
      <div className="bg-grain absolute inset-0" />
    </div>
  );
}
