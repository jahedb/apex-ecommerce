import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://apex-ecommerce.vercel.app"),
  title: {
    default: "Apex Steel Works",
    template: "%s | Apex Steel Works",
  },
  description:
    "Simple online ordering for steel channels, brackets, shelves, and workshop accessories.",
  keywords: [
    "steel c-channel",
    "industrial brackets",
    "shelving hardware",
    "builder supplies",
    "fabrication materials",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
