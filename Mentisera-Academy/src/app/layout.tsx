
import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Inter as FontSans, Poppins as FontHeadline } from 'next/font/google';
import { cn } from '@/lib/utils';

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-body",
});

const fontHeadline = FontHeadline({
  subsets: ["latin"],
  weight: ['400', '600', '700'],
  variable: "--font-headline",
});


const openGraphImage = PlaceHolderImages.find(img => img.id === 'opengraph-image');

export const metadata: Metadata = {
  manifest: "/manifest.json",
  title: {
    default: "MENTISA: Pakistan's #1 Online Academy for Teacher & Corporate Training",
    template: "%s",
  },
  description: 'Join Pakistan\'s #1 online academy for teacher license preparation (Sindh, Punjab), FPSC lecturer prep, professional development, and corporate training. Expert-led courses to advance your career.',
  keywords: "teacher license Pakistan, teaching license Sindh, teaching license Punjab, online academy Pakistan, corporate training, professional development, MENTISA Academy, FPSC lecturer prep, Pakistan's #1 online academy",
  openGraph: {
    title: "MENTISA: Pakistan's #1 Online Academy for Teacher & Corporate Training",
    description: 'Join Pakistan\'s #1 online academy for teacher license preparation, professional development, and corporate training.',
    url: 'https://mentisa.pk',
    siteName: 'MENTISA Academy',
    images: openGraphImage ? [
      {
        url: openGraphImage.imageUrl,
        width: 1200,
        height: 630,
      },
    ] : [],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "MENTISA: Pakistan's #1 Online Academy for Teacher & Corporate Training",
    description: 'Join Pakistan\'s #1 online academy for teacher license preparation, professional development, and corporate training.',
    images: openGraphImage ? [openGraphImage.imageUrl] : [],
  },
};

import { AuthProvider } from "@/context/AuthContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="!scroll-smooth" suppressHydrationWarning>
      <head>
        {/* <!-- Google tag (gtag.js) --> */}
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-V96GTV9CCS" />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-V96GTV9CCS');
          `}
        </Script>
      </head>
      <body className={cn(
        "min-h-screen bg-background font-sans antialiased",
        fontSans.variable,
        fontHeadline.variable
      )} suppressHydrationWarning>
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}

