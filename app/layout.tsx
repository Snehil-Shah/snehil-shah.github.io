import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { Connect } from './connect'
import { ThemeProvider } from 'next-themes'
import { AUTHOR, TWITTER_HANDLE, WEBSITE_URL } from '@/lib/constants'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

const DESCRIPTION =
  'Open-source work on Postgres infra/tooling, distributed systems, performance engineering, and Elixir. Creator and maintainer of ExFuzz and pg_dispatch.'

export const metadata: Metadata = {
  metadataBase: new URL(WEBSITE_URL),
  alternates: {
    canonical: './',
  },
  title: {
    default: AUTHOR,
    template: `%s | ${AUTHOR}`,
  },
  description: DESCRIPTION,
  authors: [{ name: AUTHOR, url: WEBSITE_URL }],
  openGraph: {
    type: 'website',
    siteName: AUTHOR,
    title: AUTHOR,
    description: DESCRIPTION,
    url: './',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: AUTHOR }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: TWITTER_HANDLE,
    images: ['/og.png'],
  },
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-inter-tight)]">
            <div className="relative mx-auto w-full max-w-screen-sm flex-1 px-4 pt-20">
              <Header />
              {children}
              <Connect />
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
