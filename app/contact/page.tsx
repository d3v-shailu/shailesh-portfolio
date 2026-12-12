import type { Metadata } from "next";
import Contact from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Open to remote AI/ML and full-stack roles, can start immediately. Email, phone/WhatsApp, GitHub, LinkedIn — Ballia, Uttar Pradesh, India.",
};

export default function ContactPage() {
  return <Contact />;
}
