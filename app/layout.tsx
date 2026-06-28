import React from "react"
import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond, DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from "@/context/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { FloatingShapes } from "@/components/floating-shapes"
import { OrganizationSchema, WebsiteSchema, LocalBusinessSchema } from "@/components/structured-data"
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tgmontessori.com'),
  title: {
    default: 'TG Montessori | Premium Montessori Educational Toys & Playschool Equipment',
    template: '%s | TG Montessori',
  },
  description: 'Discover authentic Montessori educational toys and playschool equipment. Premium wooden learning materials for curious minds. Handcrafted toys supporting Montessori method development.',
  keywords: ['Montessori toys', 'educational toys India', 'wooden learning materials', 'playschool equipment', 'Montessori education', 'learning materials for kids', 'sensorial development', 'early childhood education'],
  authors: [{ name: 'TG Montessori' }],
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://tgmontessori.com',
    title: 'TG Montessori | Premium Educational Toys & Playschool Equipment',
    description: 'Authentic Montessori toys and educational equipment designed to spark curiosity, creativity, and joy in every child.',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'TG Montessori Educational Toys',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TG Montessori | Handcrafted Educational Toys',
    description: 'Premium Montessori materials and playschool equipment for early childhood development.',
    images: ['/og-image.png'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable} ${dmSans.variable} ${plusJakarta.variable} font-serif antialiased`}>
        <OrganizationSchema />
        <WebsiteSchema />
        <LocalBusinessSchema />
        <FloatingShapes />
        <CartProvider>
          <div className="relative" style={{ zIndex: 1 }}>
            {children}
          </div>
          <CartDrawer />
        </CartProvider>
        <Analytics />

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1010073434853765');
            fbq('track', 'PageView');
          `}
        </Script>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1010073434853765&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        {/* End Meta Pixel Code */}
      </body>
    </html>
  )
}
