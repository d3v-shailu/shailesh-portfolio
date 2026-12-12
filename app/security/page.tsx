import type { Metadata } from "next";
import Security from "@/components/sections/security";

export const metadata: Metadata = {
  title: "Security",
  description:
    "Independent bug-bounty research on HackerOne — IDOR, Supabase RLS bypass, JWT secret reuse, WebSocket auth bypass — and a 118-finding production security audit.",
};

export default function SecurityPage() {
  return <Security />;
}
