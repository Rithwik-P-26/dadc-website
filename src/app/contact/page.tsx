import Contact from "@/components/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — DADC | IIT Delhi Abu Dhabi",
  description: "Get in touch with the Digital Arts and Design Club. Join us and create something extraordinary.",
};

export default function ContactPage() {
  return <Contact />;
}
