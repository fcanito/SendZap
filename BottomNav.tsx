'use client'
// src/components/BottomNav.tsx

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function BottomNav() {
  const path = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40">
      <div className="flex max-w-md mx-auto">
        <Link href="/" className={`flex-1 flex flex-col items-center gap-1 py-3 ${path === '/' ? 'text-[#1a7a4a]' : 'text-gray-400'}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" strokeWidth="1.5"/>
            <circle cx="9" cy="7" r="4" strokeWidth="1.5"/>
          </svg>
          <span className="text-[10px] font-medium">Destinatários</span>
        </Link>
        <Link href="/historico" className={`flex-1 flex flex-col items-center gap-1 py-3 ${path === '/historico' ? 'text-[#1a7a4a]' : 'text-gray-400'}`}>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
            <path d="M12 8v4l3 3" strokeWidth="1.5"/>
          </svg>
          <span className="text-[10px] font-medium">Histórico</span>
        </Link>
      </div>
    </nav>
  )
}
