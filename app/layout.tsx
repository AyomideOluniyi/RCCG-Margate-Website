import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'RCCG Open Heaven Christian Centre Margate',
  description: 'A welcoming church family in Margate, Kent. Join us for worship, fellowship, and community. All are welcome.',
  keywords: 'RCCG, church, Margate, Kent, Christian, worship, Open Heaven',
  openGraph: {
    title: 'RCCG Open Heaven Christian Centre Margate',
    description: 'A welcoming church family in Margate, Kent.',
    type: 'website',
    images: [{ url: '/rccg-logo.png', width: 512, height: 512, alt: 'RCCG Open Heaven CC Margate' }],
  },
  twitter: {
    card: 'summary',
    images: ['/rccg-logo.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
