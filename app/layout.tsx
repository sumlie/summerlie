import type { Metadata } from "next";
import type { ReactNode } from "react";

import { RootLayout } from "@/app";

export const metadata: Metadata = {
  title: "Summerlie",
  description: "Адаптивные витрины для малого бизнеса.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return <RootLayout>{children}</RootLayout>;
}
