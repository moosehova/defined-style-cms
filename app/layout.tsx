import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Defined Style Fitness CMS',
  description: 'Content Management System for Defined Style Fitness Zambia',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'DSF Admin',
    statusBarStyle: 'black-translucent',
  },
  themeColor: '#0037b0',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wght@8..144,100..1000&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" rel="stylesheet" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="bg-surface font-body-md text-on-surface antialiased" style={{ fontFamily: 'Roboto Flex, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
