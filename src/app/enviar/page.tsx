'use client'
// src/app/enviar/page.tsx — Tela de Envio

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Topbar from '@/components/Topbar'
import BottomNav from '@/components/BottomNav'
import { useApp } from '@/context/AppContext'

export default function EnviarPage() {
  const router = useRouter()
  const { contatosSelecionados, personalizarMensagem, registrarEnvio, mensagemTemplate } = useApp()
  const [indice, setIndice] = useState(0)
  const [mensagem, setMensagem] = useState('')

  const total = contatosSelecionados.length
  const contato = contatosSelecionados[indice]
  const progresso = total > 0 ? (indice + 1) / total : 0

  useEffect(() => {
    if (!contato || !mensagemTemplate) return
    const msg = personalizarMensagem(contato)
    setMensagem(msg)
  }, [indice, contatosSelecionados, mensagemTemplate])

  useEffect(() => {
    if (total === 0) router.replace('/')
  }, [total, router])

  if (!contato) return null

  const iniciais = contato.nome.trim().split(' ').slice(0, 2).map(p => p[0]?.toUpperCase()).join('')

  function handleAbrir() {
    let numeroLimpo = contato.numero.replace(/\D/g, '')
    if (!numeroLimpo.startsWith('55')) {
      numeroLimpo = '55' + numeroLimpo
    }
    const url = `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagem)}`
    window.open(url, '_blank')
    registrarEnvio(contato)
  }

  function handleProximo() {
    if (indice < total - 1) {
      setIndice(i => i + 1)
    } else {
      router.push('/historico')
    }
  }

  return (
    <div className="flex flex-col min-h-screen pb-24">
      <Topbar titulo="Enviar mensagem" subtitulo={`${indice + 1} de ${total} contato(s)`} />

      {/* Barra de progresso */}
      <div className="h-1 bg-gray-100">
        <div
          className="h-1 bg-[#1a7a4a] transition-all duration-300"
          style={{ width: `${progresso * 100}%` }}
        />
      </div>

      <main className="flex-1 px-4 py-5 space-y-4">

        {/* Contato atual */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#e1f5ee] flex items-center justify-center text-[#0f6e56] font-medium text-sm flex-shrink-0">
            {iniciais}
          </div>
          <div className="flex-1">
            <p className="text-[15px] font-medium text-gray-800">{contato.nome}</p>
            <p className="text-xs text-gray-400">{contato.numero}</p>
          </div>
          <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-3 py-1">
            {indice + 1} / {total}
          </span>
        </div>

        {/* Mensagem editável */}
        <div>
          <label className="text-xs text-gray-500 mb-1.5 block">Mensagem personalizada (editável)</label>
          <textarea
            value={mensagem}
            onChange={e => setMensagem(e.target.value)}
            rows={8}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm leading-relaxed focus:outline-none focus:border-[#1a7a4a] resize-none"
          />
        </div>

        {/* Botão WhatsApp */}
        <button
          onClick={handleAbrir}
          className="w-full bg-[#25d366] text-white py-3 rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1fba57] transition-colors"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.06L2 22l5.09-1.35A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
          </svg>
          Abrir no WhatsApp
        </button>

        {/* Próximo */}
        <button
          onClick={handleProximo}
          className="w-full border border-gray-200 text-gray-500 py-3 rounded-xl text-sm hover:bg-gray-50 transition-colors"
        >
          {indice < total - 1 ? 'Próximo contato →' : 'Ver histórico'}
        </button>

      </main>

      <BottomNav />
    </div>
  )
}
