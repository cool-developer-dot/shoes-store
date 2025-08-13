import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./Navbar";
// import Footer from "./Footer";


const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Premium Footwear Collection",
  description: "Discover the perfect blend of style and comfort. Premium footwear for every occasion.",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  other: {
    "theme-color": "#3b82f6",
    "color-scheme": "dark",
  },
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.vercel.app',
    title: 'Premium Footwear Collection',
    description: 'Discover the perfect blend of style and comfort. Premium footwear for every occasion.',
    siteName: 'Premium Footwear',
    images: [
      {
        url: '/images/1.jpg',
        width: 1200,
        height: 630,
        alt: 'Premium Footwear Collection',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Footwear Collection',
    description: 'Discover the perfect blend of style and comfort. Premium footwear for every occasion.',
    images: ['/images/1.jpg'],
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.vercel.app',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <meta name="application-name" content="Premium Footwear" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Premium Footwear" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#3b82f6" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-[#0a0a23] via-[#1a2233] to-[#232b3b]">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          {/* <Footer /> */}
        </div>
      </body>
    </html>
  );
}
