import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMC Medicine | Springer Nature Link",
  description: "BMC Medicine is an open access, peer-reviewed medical journal.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://bmcmedicine-journal.vercel.app")
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}