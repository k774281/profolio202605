import type { Metadata } from 'next'
import { Playfair_Display, Hanken_Grotesk } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

const hanken = Hanken_Grotesk({
  variable: '--font-hanken',
  subsets: ['latin'],
  weight: ['400', '700'],
})

export const metadata: Metadata = {
  title: 'Raina Portfolio',
  description: 'High-end fashion editorial portfolio',
  icons: { icon: '/favicon.png' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant" className="light">
      <body
        className={`${playfair.variable} ${hanken.variable} bg-surface text-on-surface font-body-md antialiased overflow-x-hidden selection:bg-primary-container selection:text-white`}
      >
        {children}
      </body>
    </html>
  )
}
