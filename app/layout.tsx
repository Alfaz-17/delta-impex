import React from "react"
import type { Metadata } from 'next'
import { Outfit, Syne, Space_Mono, Syncopate } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { SITE_INFO } from "@/lib/site"

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: '--font-outfit',
  display: 'swap',
});

const syne = Syne({ 
  subsets: ["latin"], 
  variable: '--font-syne',
  display: 'swap',
});

const spaceMono = Space_Mono({ 
  weight: ['400', '700'],
  subsets: ["latin"], 
  variable: '--font-mono',
  display: 'swap',
});

const syncopate = Syncopate({ 
  weight: ['400', '700'],
  subsets: ["latin"], 
  variable: '--font-syncopate',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://deltaimpex.co'),
  title: {
    default: "Delta Impex | Marine Engine Spares, Generator Sets & Ship Machinery",
    template: "%s | Delta Impex",
  },
  description: "Delta Impex is a leading stockist and exporter from Bhavnagar & Alang, India, supplying new, reconditioned, and used marine propulsion engines, diesel generator sets, crankshafts, turbochargers, and ship machinery spare parts worldwide.",
  keywords: [
    "marine spare parts",
    "marine engine spare parts",
    "marine propulsion engines",
    "marine diesel generator sets",
    "ship machinery spares",
    "Alang marine spare parts",
    "Bhavnagar marine export",
    "reconditioned marine engines",
    "Caterpillar marine engine spares",
    "MAN B&W spare parts",
    "Wartsila Yanmar Daihatsu spares",
    "crankshafts and turbochargers",
    "industrial machinery spares",
    "Delta Impex",
  ],
  authors: [{ name: "Delta Impex" }],
  creator: "Delta Impex",
  publisher: "Delta Impex",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "https://deltaimpex.co",
  },
  openGraph: {
    title: "Delta Impex | Marine Engines, Generator Sets & Ship Spare Parts",
    description: "Global provider of tested new, reconditioned, and used marine engine spare parts, diesel generator sets, and industrial machinery from Bhavnagar & Alang, India.",
    url: 'https://deltaimpex.co',
    siteName: 'Delta Impex',
    images: [
      {
        url: '/images/hero-warehouse.png',
        width: 1672,
        height: 941,
        alt: 'Delta Impex Marine Engines & Ship Spare Parts Warehouse',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delta Impex | Marine Engine Spares & Generator Sets',
    description: 'Tested new, reconditioned, and used marine propulsion engines, generator sets, and ship spare parts dispatched globally from Bhavnagar & Alang, India.',
    images: ['/images/hero-warehouse.png'],
  },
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
  icons: {
    icon: [
      { url: '/icon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  manifest: '/manifest',
}

export const viewport = {
  themeColor: '#001a3d',
  width: 'device-width',
  initialScale: 1,
}

import { Providers } from "@/components/providers"
import { WhatsAppButton } from "@/components/common/whatsapp-button"
import StructuredData from "@/components/seo/structured-data"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body className={`${outfit.variable} ${syne.variable} ${spaceMono.variable} ${syncopate.variable} font-sans antialiased text-foreground`}>
        <StructuredData />
        <Providers>
          {children}
          <WhatsAppButton />
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
