import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { AuthProvider } from '@/context/AuthContext'
import { Toaster } from 'react-hot-toast'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  icons: {
    icon: '/icon.svg',
  },
  title: {
    template: '%s | VRAM Estates',
    default: 'VRAM Estates — Luxury Real Estate | Delhi NCR & Gurgaon',
  },
  description:
    "Delhi NCR's premier luxury real estate advisory. Exclusive access to DLF Privana, Adani Samsara, M3M Golf Estate, Max Estates 361 & Godrej Properties in Gurgaon.",
  keywords: [
    'DLF Privana Gurgaon',
    'luxury apartments Gurgaon',
    'Adani Samsara Vilasa',
    'M3M Golf Estate',
    'Max Estates 361',
    'Godrej Properties Gurgaon',
    'real estate advisor Delhi NCR',
    'VRAM Estates',
    'Match Best Group',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'VRAM Estates',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#0D0D0D] text-[#CCCCCC] antialiased">
        <AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1a1a1a',
                color: '#e8e8e8',
                border: '1px solid rgba(201,168,76,0.3)',
                borderRadius: '2px',
              },
              success: { iconTheme: { primary: '#c9a84c', secondary: '#0a0a0a' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#0a0a0a' } },
            }}
          />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
