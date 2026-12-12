import type { Metadata } from "next";
import Certifications from "@/components/sections/certifications";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Forage job simulations — Deloitte Data Analytics, J.P. Morgan Quantitative Research, AWS Solutions Architecture, Quantium Software Engineering, Tata Cybersecurity — plus IIRS/ISRO AI/ML for Geodata Analysis.",
};

export default function CertificationsPage() {
  return <Certifications />;
}
