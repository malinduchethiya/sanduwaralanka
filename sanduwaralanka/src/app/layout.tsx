import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sanduwara Lanka | Sri Lankan Coconut Coir Supplier",
    template: "%s | Sanduwara Lanka",
  },
  description: "Quality coconut husks and natural coconut coir, sourced in Sri Lanka and supplied to businesses looking for dependable agricultural materials.",
  keywords: ["coconut husks", "coconut coir", "coconut fibre", "coconut husk chips", "Sri Lanka", "coir supplier", "agricultural materials"],
  authors: [{ name: "Sanduwara Lanka" }],
  creator: "Sanduwara Lanka",
  publisher: "Sanduwara Lanka",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: "https://sanduwaralanka.com",
    siteName: "Sanduwara Lanka",
    title: "Sanduwara Lanka | Sri Lankan Coconut Coir Supplier",
    description: "Quality coconut husks and natural coconut coir, sourced in Sri Lanka and supplied to businesses looking for dependable agricultural materials.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sanduwara Lanka - Coconut husks in Sri Lankan plantation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanduwara Lanka | Sri Lankan Coconut Coir Supplier",
    description: "Quality coconut husks and natural coconut coir, sourced in Sri Lanka and supplied to businesses looking for dependable agricultural materials.",
    images: ["/images/og-image.jpg"],
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-cocoa">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1 pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}