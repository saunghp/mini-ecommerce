import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact | Saung",
  description: "Questions about an order or a product? Get in touch.",
};

export default function ContactPage() {
  return <ContactContent />;
}
