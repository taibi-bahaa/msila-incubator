import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "sonner";
import { SiteHeader } from "@/components/layout/site-header";
import { AiChatWidget } from "@/components/ui/ai-chat-widget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://incubator.univ-msila.dz"),
  title: {
    default: "University of M'sila Business Incubator",
    template: "%s | M'sila Incubator",
  },
  description:
    "Programs, training, services, startup stories, and contact access for the University of M'sila Business Incubator.",
  manifest: "/manifest.json",
  applicationName: "BISpace",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "BISpace",
  },
  icons: {
    icon: [
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icon-192x192.png", sizes: "192x192" }],
  },
  openGraph: {
    title: "University of M'sila Business Incubator",
    description:
      "A high-performance entrepreneurship platform for programs, services, startups, and incubator news.",
    siteName: "M'sila Incubator",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#06b6d4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Toaster theme="dark" richColors />
        <SiteHeader />
        {children}
        <AiChatWidget />
      </body>
    </html>
  );
}
