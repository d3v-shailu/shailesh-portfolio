import type { Metadata } from "next";
import Services from "@/components/sections/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, AI / WhatsApp automation and AI agent development — security-hardened by default. Indicative starting prices.",
};

export default function ServicesPage() {
  return <Services />;
}
