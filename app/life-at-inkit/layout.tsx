import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Life at INK IT | INK IT Solutions",
  description: "Discover the people and culture at INK IT Solutions.",
  alternates: { canonical: "/life-at-inkit" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
