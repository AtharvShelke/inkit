import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Global Capability Centre | INK IT Solutions",
  description: "Explore INK IT Solutions global delivery and consulting capabilities.",
  alternates: { canonical: "/gcc" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
