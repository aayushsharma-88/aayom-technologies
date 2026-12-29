import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";



export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "AAYOM TECHNOLOGIES",
    "Digital Agency",
    "Web Development",
    "Custom Web Applications",
    "UI/UX Design",
    "Next.js Development",
    "E-commerce Development",
    "Website Redesign",
  ],
  authors: [{ name: siteConfig.founder.name, url: siteConfig.founder.portfolioUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  icons: {
    icon: siteConfig.logo.src,
    apple: siteConfig.logo.src,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.logo.src,
        width: 1200,
        height: 800,
        alt: siteConfig.logo.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [siteConfig.logo.src],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#F3F7FF] text-[#101B3C] antialiased">
        <MotionProvider>
          <Navbar />
          <main className="flex-1 pt-20">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
