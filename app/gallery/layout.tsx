import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Gallery | INK IT Solutions",
  description: "Browse photographs from INK IT Solutions.",
  alternates: { canonical: "/gallery" },
};

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
