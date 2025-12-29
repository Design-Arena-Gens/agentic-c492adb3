import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://gamting.com'),
  title: 'Gamting - Premium Sports Betting, Casino & Exchange Platform',
  description: 'Experience the ultimate online betting platform with Gamting. Access world-class sports betting, live casino games, betting exchange, and sportsbook. Join thousands of players winning big with competitive odds, live betting, and instant payouts.',
  keywords: 'sports betting, online casino, betting exchange, sportsbook, live betting, casino games, sports odds, online gambling, bet online, live casino, cricket betting, football betting, tennis betting',
  authors: [{ name: 'Gamting' }],
  creator: 'Gamting',
  publisher: 'Gamting',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gamting.com',
    siteName: 'Gamting',
    title: 'Gamting - Premium Sports Betting, Casino & Exchange Platform',
    description: 'Experience the ultimate online betting platform with Gamting. Access world-class sports betting, live casino games, betting exchange, and sportsbook.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Gamting - Premium Betting Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gamting - Premium Sports Betting, Casino & Exchange Platform',
    description: 'Experience the ultimate online betting platform with Gamting.',
    images: ['/og-image.jpg'],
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
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body>{children}</body>
    </html>
  )
}
