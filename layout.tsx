// src/app/layout.tsx

import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { AppProvider } from '@/context/AppContext'

const geist = Geist({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SendZap',
  description: 'Envio de mensagens personalizadas via WhatsApp',
  manifest: '/manifest.json',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${geist.className} bg-gray-50 min-h-screen`}>
        <AppProvider>
          <div className="max-w-md mx-auto min-h-screen bg-white shadow-sm relative">
            {children}
          </div>
        </AppProvider>
      </body>
    </html>
  )
}
