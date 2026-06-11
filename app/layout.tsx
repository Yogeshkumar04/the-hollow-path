import type { Metadata, Viewport } from "next";
import { SiteNav } from "@/components/SiteNav";
import { ScrollOrchestrator } from "@/components/ScrollOrchestrator";
import { homeMetadata } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = homeMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050507",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteNav />
        <ScrollOrchestrator />
        {children}
      </body>
    </html>
  );
}
