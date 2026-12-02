import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Defined Style Fitness CMS',
  description: 'Content Management System for Defined Style Fitness',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  )
}
