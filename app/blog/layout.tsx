import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Insights & News | INK IT Solutions",
  description: "Explore the latest enterprise technology insights and news from INK IT Solutions.",
  alternates: { canonical: "/blog" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
