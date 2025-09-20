import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from '@/components/providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aim Best Mowing - Expert Lawn Care and Maintenance',
  description: 'Professional lawn mowing, garden maintenance, hedge trimming, landscaping, and more in Invercargill and Southland. Reliable service with a satisfaction guarantee.',
  generator: 'Akashdeep Singh',
  applicationName: 'Aim Best Mowing',
  keywords: ['Lawn Mowing', 'Garden Maintenance', 'Hedge Trimming', 'Landscaping', 'Gutter Cleaning', 'Rubbish Removal', 'Invercargill', 'Southland', 'New Zealand'],
  authors: [{ name: 'Akashdeep Singh', url: 'https://akashdeep.dev' }],
  colorScheme: 'light dark',
  creator: 'Akashdeep Singh',
  publisher: 'Akashdeep Singh',
  metadataBase: new URL('https://aimbestmowing.com'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
