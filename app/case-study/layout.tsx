import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Client Case Studies | INK IT Solutions",
  description: "Explore published INK IT Solutions enterprise transformation case studies.",
  alternates: { canonical: "/case-study" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
