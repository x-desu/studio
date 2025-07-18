import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Asbae - Transforming Ideas into Digital Realities",
  description: "We build modern, responsive, and powerful web applications designed to elevate your business and engage your audience.",
  keywords: ["web development", "react", "nextjs", "ui/ux design", "cloud solutions", "seo"],
  openGraph: {
    title: "Asbae - Transforming Ideas into Digital Realities",
    description: "Modern, responsive, and powerful web applications.",
    url: "https://asbae.com", // Replace with your actual domain
    siteName: "Asbae",
    images: [
      {
        url: "/assets/hero3.png", // Assuming this is your opengraph image
        width: 1200,
        height: 630,
        alt: "Asbae - Digital Innovation",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Asbae - Transforming Ideas into Digital Realities",
    description: "Modern, responsive, and powerful web applications.",
    images: ["/assets/hero3.png"], // Assuming this is your twitter card image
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
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <div className="relative flex min-h-screen flex-col bg-background">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
