'use client'
// src/components/Topbar.tsx

import { useState } from 'react'
import PainelAjuda from './PainelAjuda'
import PainelConfiguracoes from './PainelConfiguracoes'

interface Props {
  titulo: string
  subtitulo?: string
}

export default function Topbar({ titulo, subtitulo }: Props) {
  const [ajuda, setAjuda] = useState(false)
  const [config, setConfig] = useState(false)

  return (
    <>
      <header className="bg-[#1a7a4a] px-4 pt-4 pb-5">
        <div className="flex items-start justify-between max-w-md mx-auto">
          <div>
            <h1 className="text-white text-[18px] font-medium leading-tight">{titulo}</h1>
            {subtitulo && <p className="text-white/70 text-[11px] mt-0.5">{subtitulo}</p>}
          </div>
          <div className="flex gap-2 mt-0.5">
            <button
              onClick={() => setAjuda(true)}
              className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors"
              title="Ajuda"
            >
              <span className="text-white text-sm font-medium">?</span>
            </button>
            <button
              onClick={() => setConfig(true)}
              className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors"
              title="Configurações"
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" strokeWidth="2"/>
                <path strokeWidth="2" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
              </svg>
            </button>
          </div>
        </div>
      </header>
      {ajuda && <PainelAjuda onClose={() => setAjuda(false)} />}
      {config && <PainelConfiguracoes onClose={() => setConfig(false)} />}
    </>
  )
}
