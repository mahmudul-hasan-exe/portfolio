import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Mahmudul Hasan — Flutter & Laravel Developer',
  description: 'Mobile and web developer from Tangail, Bangladesh. Specialising in Flutter, Android, and Laravel.',
  keywords: ['Flutter developer', 'Laravel developer', 'Android developer', 'Bangladesh', 'Mahmudul Hasan'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
