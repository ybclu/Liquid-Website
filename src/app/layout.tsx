import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Liquid: The Future of Restaurant POS',
  description: 'Revolutionary POS system for restaurants. Low credit card processing rates, customizable AI add-ons, and solutions that bring the future to your restaurant today.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

