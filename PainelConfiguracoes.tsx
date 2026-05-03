'use client'
// src/components/PainelConfiguracoes.tsx

import { useState, useRef } from 'react'
import { useApp } from '@/context/AppContext'
import { lerDocx } from '@/lib/templateService'

interface Props { onClose: () => void }

export default function PainelConfiguracoes({ onClose }: Props) {
  const { camposFixos, camposAdicionais, adicionarCampo, removerCampo, caminhoTemplate, mensagemTemplate, setTemplate } = useApp()
  const [novoCampo, setNovoCampo] = useState('')
  const [carregando, setCarregando] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleDocx(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setCarregando(true)
    try {
      const texto = await lerDocx(file)
      setTemplate(file.name, texto)
    } catch {
      alert('Erro ao ler o arquivo .docx')
    } finally {
      setCarregando(false)
    }
  }

  function handleAdicionarCampo() {
    adicionarCampo(novoCampo)
    setNovoCampo('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-md bg-white rounded-t-2xl shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white pt-4 px-6 pb-2">
          <div className="w-9 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
          <h2 className="text-lg font-medium text-gray-800">Configurações</h2>
        </div>

        <div className="px-6 pb-8 space-y-5">
          {/* Campos fixos */}
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500 mb-3">Campos obrigatórios (fixos)</p>
            <div className="flex flex-wrap gap-2">
              {camposFixos.map(c => (
                <span key={c} className="flex items-center gap-1.5 bg-gray-200 text-gray-600 rounded-full px-3 py-1 text-xs">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" strokeWidth="2"/><path d="M7 11V7a5 5 0 0110 0v4" strokeWidth="2"/></svg>
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Campos adicionais */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Campos adicionais</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {camposAdicionais.map(c => (
                <span key={c} className="flex items-center gap-1.5 bg-[#e1f5ee] text-[#0f6e56] rounded-full px-3 py-1 text-xs">
                  {c}
                  <button onClick={() => removerCampo(c)} className="hover:opacity-70 text-sm leading-none">×</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={novoCampo}
                onChange={e => setNovoCampo(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAdicionarCampo()}
                placeholder="Novo campo..."
                className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#1a7a4a]"
              />
              <button
                onClick={handleAdicionarCampo}
                className="bg-[#1a7a4a] text-white w-10 h-10 rounded-xl flex items-center justify-center hover:bg-[#155f3a] transition-colors text-lg"
              >+</button>
            </div>
          </div>

          <div className="border-t border-gray-100" />

          {/* Template */}
          <div>
            <p className="text-xs font-medium text-gray-500 mb-2">Template da mensagem</p>
            <input ref={fileRef} type="file" accept=".docx" onChange={handleDocx} className="hidden" />
            <button
              onClick={() => fileRef.current?.click()}
              disabled={carregando}
              className="w-full border border-[#1a7a4a] text-[#1a7a4a] rounded-xl py-2.5 text-sm flex items-center justify-center gap-2 hover:bg-[#e1f5ee] transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeWidth="1.5"/><polyline points="14 2 14 8 20 8" strokeWidth="1.5"/></svg>
              {carregando ? 'Carregando...' : 'Selecionar arquivo .docx'}
            </button>

            {caminhoTemplate && (
              <div className="mt-3 space-y-2">
                <div className="flex items-center gap-2 bg-[#e1f5ee] border border-[#1a7a4a] rounded-xl px-3 py-2">
                  <svg className="w-4 h-4 text-[#1a7a4a] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeWidth="1.5"/><polyline points="14 2 14 8 20 8" strokeWidth="1.5"/></svg>
                  <span className="text-xs text-[#1a7a4a] truncate">{caminhoTemplate}</span>
                </div>
                <div className="bg-[#e1f5ee] rounded-xl p-3">
                  <p className="text-xs text-[#085041] leading-relaxed whitespace-pre-wrap">{mensagemTemplate}</p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-full bg-[#1a7a4a] text-white py-3 rounded-xl text-sm font-medium hover:bg-[#155f3a] transition-colors"
          >
            Salvar configurações
          </button>
        </div>
      </div>
    </div>
  )
}
