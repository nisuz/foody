import '../styles/globals.css'
import React from 'react'
import Header from '../components/Header'
import LoadingBar from '../components/LoadingBar'

// NOTE: update `metadataBase` to your production site URL (used for canonical & open graph)
export const metadata = {
  // Production base URL for canonical/open graph — updated to the requested domain
  metadataBase: new URL('https://thefoodhubcafe.com.np'),
  title: 'The Food Hub Cafe — Best cafe in Kathmandu (Thankot)',
  description: 'The Food Hub Cafe in Thankot — your local spot for great coffee, breakfast, brunch and cozy vibes. Visit us for handcrafted drinks and home-style dishes.',
  keywords: [
    'best cafe in kathmandu',
    'thankot',
    'the food hub cafe',
    'cafe in kathmandu',
    'coffee shop',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'The Food Hub Cafe — Best cafe in Kathmandu (Thankot)',
    description: 'The Food Hub Cafe in Thankot — handcrafted coffee, great breakfast and a cozy atmosphere.',
    url: '/',
    siteName: 'The Food Hub Cafe',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'The Food Hub Cafe — Thankot',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Food Hub Cafe — Best cafe in Kathmandu (Thankot)',
    description: 'Handcrafted coffee, breakfast and brunch at The Food Hub Cafe in Thankot.',
    images: ['/og-image.png'],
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
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Include a small <head> block for canonical and JSON-LD structured data.
  // The `metadata` export above handles most meta tags for Next.js.
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://thefoodhubcafe.com.np/" />
        <script
          type="application/ld+json"
          // JSON-LD for Organization / Website
          dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "The Food Hub Cafe",
            "url": "https://thefoodhubcafe.com.np/",
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://thefoodhubcafe.com.np/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          }) }}
        />
      </head>
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
