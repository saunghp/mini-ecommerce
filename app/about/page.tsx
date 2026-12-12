import type { Metadata } from "next";
import AboutContent from "./AboutContent";

// page.tsx stays a Server Component so it can export metadata;
// the MUI layout lives in a client component.
export const metadata: Metadata = {
  title: "About | Saung",
  description: "Who we are and how we shop for you.",
};

export default function AboutPage() {
  return <AboutContent />;
}
