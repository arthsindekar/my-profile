import { profile } from "@/data/profile";
import { Container } from "./Container";
import { SocialLinks } from "./SocialLinks";

// With Cache Components, reading the clock must happen in a cached
// function; the year is stamped when the page is prerendered.
async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();

  return (
    <footer id="contact" className="mt-32 border-t border-line">
      <Container className="flex flex-col gap-10 py-14 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-muted">{profile.contactLine}</p>
          <a
            href={`mailto:${profile.email}`}
            className="text-glow mt-2 inline-block text-2xl font-medium tracking-tight text-fg transition-opacity hover:opacity-80 sm:text-3xl"
          >
            {profile.email}
          </a>
        </div>
        <SocialLinks />
      </Container>
      <Container className="pb-10">
        <p className="text-xs text-subtle">
          © {year} {profile.name}
        </p>
      </Container>
    </footer>
  );
}
