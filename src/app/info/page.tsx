import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";

export const metadata: Metadata = {
  title: "Info",
  description: "[A one-line description of you, your background and experience.]",
  alternates: { canonical: "/info" },
};

export default function InfoPage() {
  return (
    <>
      <Container size="narrow" className="pt-12 sm:pt-20">
        <About />
      </Container>
      <Experience />
    </>
  );
}
