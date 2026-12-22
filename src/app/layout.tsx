import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "BMC Medicine Journal | Research & Publishing",
  description: "Academic journal publishing platform demonstration with article discovery and author services."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}