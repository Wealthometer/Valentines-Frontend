import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import './globals.css'

const _geist = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Valentine | Connect & Celebrate Love',
  description: 'Create beautiful Valentine cards, write AI-powered love letters, and connect with your soulmate',
  keywords: 'valentine, love letters, romantic cards, couples, matching',
  authors: [{ name: 'Valentine Team' }],
  openGraph: {
    title: 'Valentine | Connect & Celebrate Love',
    description: 'Create beautiful Valentine cards, write AI-powered love letters, and connect with your soulmate',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
