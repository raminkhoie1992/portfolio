import type { Metadata } from "next";
import { GeistSans } from "geist/font";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ramin | Senior Frontend Developer",
    template: "%s | Ramin Portfolio",
  },
  description: "Senior Frontend Developer specializing in React, TypeScript, and building cinematic digital experiences. Open to remote work and relocation to Germany.",
  keywords: ["Frontend Developer", "React", "Next.js", "TypeScript", "Tailwind CSS", "Web Developer", "Portfolio", "Germany"],
  authors: [{ name: "Ramin" }],
  creator: "Ramin",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-domain.vercel.app", // بعد از دیپلوی تغییر دهید
    siteName: "Ramin Portfolio",
    title: "Ramin | Senior Frontend Developer",
    description: "Building Digital Worlds, One Experience at a Time",
    images: [
      {
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Ramin Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramin | Senior Frontend Developer",
    description: "Building Digital Worlds, One Experience at a Time",
    images: ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body className="antialiased bg-background text-foreground">
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}