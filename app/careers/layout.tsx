import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Careers | INK IT Solutions",
  description: "Explore career opportunities and work at INK IT Solutions.",
  alternates: { canonical: "/careers" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
