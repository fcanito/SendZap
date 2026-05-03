// src/app/layout.tsx

import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { AppProvider } from '@/context/AppContext'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SendZap',
  description: 'Envio de mensagens personalizadas via WhatsApp',
  manifest: '/manifest.json',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <AppProvider>
          <div className="max-w-md mx-auto min-h-screen bg-white shadow-sm relative">
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  )
}
