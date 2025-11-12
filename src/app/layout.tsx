import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-inter'
})

const playfair = Playfair_Display({ 
  weight: ['600', '700', '900'],
  subsets: ['latin'],
  variable: '--font-playfair'
})

export const metadata: Metadata = {
  title: 'Amigos IAS - UPSC Coaching Excellence',
  description: 'Transform Your Dreams into Reality with India\'s Premier IAS Academy',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} min-h-screen bg-gradient-to-br from-[#0A1929] via-[#1A2942] to-[#2D3E5C]`}>
        {children}
      </body>
    </html>
  )
}
