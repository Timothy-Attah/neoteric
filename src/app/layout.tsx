import type { Metadata, Viewport } from "next";

import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/footer/footer";
import { NavigationProvider } from "@/context/navigation-context";

import { inter, spaceGrotesk } from "@/fonts/fonts";
import LoadingScreen from "@/components/loading/loading-screen";
import ScrollProgress from "@/components/scroll-progress";
import BackToTop from "@/components/back-to-top";
import CursorGlow from "@/components/cursor";

export const viewport: Viewport = {
  themeColor: "#071C36",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://neoteric-engineering.vercel.app"),

  title: {
    default: "Neoteric Contracting Services",
    template: "%s | Neoteric Contracting Services",
  },

  description:
    "Neoteric Contracting Services delivers engineering, construction, facility management, maintenance, and infrastructure solutions with a commitment to quality, safety, and innovation.",

  keywords: [
    "Engineering",
    "Construction",
    "Facility Management",
    "Building Services",
    "Infrastructure",
    "Civil Engineering",
    "Industrial Maintenance",
    "Engineering Company",
    "Nigeria Engineering",
    "Commercial Construction",
  ],

  authors: [
    {
      name: "Neoteric Contracting Services",
    },
  ],

  creator: "Neoteric Contracting Services",

  publisher: "Neoteric Contracting Services",

  category: "Engineering",

  applicationName: "Neoteric Contracting Services",

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Neoteric Contracting Services",
    description:
      "Engineering, construction, facility management, and infrastructure solutions delivered with quality, safety, and innovation.",
    url: "https://neoteric-engineering.vercel.app",
    siteName: "Neoteric Contracting Services",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Neoteric Contracting Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Neoteric Contracting Services",
    description:
      "Engineering, construction, facility management, and infrastructure solutions.",
    images: ["/opengraph-image.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],

    apple: "/apple-touch-icon.png",

    shortcut: "/favicon.ico",
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Neoteric",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <LoadingScreen />
        <CursorGlow />

        <ScrollProgress />
        <BackToTop />
        <NavigationProvider>
          <Navbar />
          {children}
        </NavigationProvider>
        <Footer />
      </body>
    </html>
  );
}
