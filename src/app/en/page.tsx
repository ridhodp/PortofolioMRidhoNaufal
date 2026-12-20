import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  alternates: { canonical: "/en", languages: { id: "/", en: "/en" } },
};

export default function EnglishHome() {
  return <HomePage lang="en" />;
}
