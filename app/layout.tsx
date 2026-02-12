import type { Metadata, Viewport } from 'next'
import { Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _nunito = Nunito({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'TaskBuddies - Fun Todo App for Kids!',
  description: 'A playful and rewarding task management app designed for children. Complete tasks, earn stars, and celebrate achievements!',
}

export const viewport: Viewport = {
  themeColor: '#4ade80',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
