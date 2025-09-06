import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';

// Load Google Font
const inter = Inter({ subsets: ['latin'] });

// Metadata for SEO and Open Graph
export const metadata: Metadata = {
  title: 'ProxyGo.site || Check Your Proxy || Proxy Leak Checker',
  description: 'Comprehensive proxy testing and verification service for fast and accurate results.',
  openGraph: {
    title: 'ProxyGo.site - Check Your Proxy',
    description: 'Comprehensive proxy testing and verification service for fast and accurate results.',
    url: 'https://proxygo.site',
    siteName: 'ProxyGo.site',
    images: [
      {
        url: '/proxygo-og-image.jpg', // Place this image in the public folder
        width: 1200,
        height: 628,
        alt: 'ProxyGo.site Open Graph Image',
      },
    ],
    locale: 'en_US', // Adjust locale as needed
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image', // Ensures a large image is shown on Twitter
    title: 'ProxyGo.site - Check Your Proxy',
    description: 'Comprehensive proxy testing and verification service for fast and accurate results.',
    images: ['/proxygo-og-image.jpg'], // Same as Open Graph image
  },
};

// Root layout component
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Add a favicon */}
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
