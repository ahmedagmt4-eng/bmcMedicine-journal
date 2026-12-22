import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Springer Nature Link | Home for all research",
  description: "Search and discover research articles, journals, books and authors across Springer Nature Link.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bmcmedicine-journal.vercel.app")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}