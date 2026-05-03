'use client'
// src/app/historico/page.tsx — Tela de Histórico

import { useRouter } from 'next/navigation'
import Topbar from '@/components/Topbar'
import BottomNav from '@/components/BottomNav'
import { useApp } from '@/context/AppContext'

export default function HistoricoPage() {
  const router = useRouter()
  const { historico } = useApp()

  function formatarHora(d: Date) {
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="flex flex-col min-h-screen pb-24">
      <Topbar titulo="Histórico" subtitulo="Envios desta sessão" />

      <main className="flex-1 px-4 py-5">
        {historico.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 gap-3">
            <svg className="w-12 h-12 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="1.5"/>
              <path d="M12 8v4l3 3" strokeWidth="1.5"/>
            </svg>
            <p className="text-sm text-gray-400">Nenhum envio nesta sessão.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 font-medium">
                {historico.length} mensagem(ns) enviada(s)
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-400 bg-gray-100 rounded-full px-2.5 py-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" strokeWidth="2"/>
                  <path d="M7 11V7a5 5 0 0110 0v4" strokeWidth="2"/>
                </svg>
                Sessão
              </span>
            </div>

            {/* Lista */}
            <div className="divide-y divide-gray-100">
              {historico.map((item, i) => {
                const iniciais = item.nome.trim().split(' ').slice(0, 2).map(p => p[0]?.toUpperCase()).join('')
                return (
                  <div key={i} className="flex items-center gap-3 py-3">
                    <div className="w-9 h-9 rounded-full bg-[#e1f5ee] flex items-center justify-center text-[#0f6e56] text-xs font-medium flex-shrink-0">
                      {iniciais}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 truncate">{item.nome}</p>
                      <p className="text-xs text-gray-400">{item.numero} · {formatarHora(item.horario)}</p>
                    </div>
                    <span className="text-xs bg-[#e1f5ee] text-[#0f6e56] rounded-full px-2.5 py-1 flex-shrink-0">
                      Enviado
                    </span>
                  </div>
                )
              })}
            </div>

            {/* Aviso sessão */}
            <div className="bg-gray-50 rounded-xl p-3 flex items-start gap-2">
              <svg className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2"/>
                <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2"/>
              </svg>
              <p className="text-xs text-gray-400 leading-relaxed">
                O histórico será perdido ao encerrar o app.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Botão novo disparo */}
      <div className="fixed bottom-16 left-0 right-0 px-4 pb-2 bg-white/90 backdrop-blur-sm max-w-md mx-auto">
        <button
          onClick={() => router.push('/')}
          className="w-full bg-[#1a7a4a] text-white py-3 rounded-xl text-sm font-medium hover:bg-[#155f3a] transition-colors"
        >
          Novo disparo
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
