'use client'
// src/app/page.tsx — Tela de Destinatários (tela inicial)

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Topbar from '@/components/Topbar'
import BottomNav from '@/components/BottomNav'
import { useApp } from '@/context/AppContext'
import { lerExcel } from '@/lib/excelService'
import { Contato } from '@/types'

type Origem = 'manual' | 'lista'

export default function DestinatariosPage() {
  const router = useRouter()
  const { todosCampos, camposAdicionais, mensagemTemplate, setContatosSelecionados } = useApp()

  const [origem, setOrigem] = useState<Origem>('lista')

  // Manual
  const [nome, setNome] = useState('')
  const [numero, setNumero] = useState('')
  const [extras, setExtras] = useState<Record<string, string>>({})
  const [contatosManuais, setContatosManuais] = useState<Contato[]>([])

  // Lista Excel
  const [contatosExcel, setContatosExcel] = useState<Contato[]>([])
  const [selecionados, setSelecionados] = useState<Set<number>>(new Set())
  const [nomeArquivo, setNomeArquivo] = useState('')
  const [carregando, setCarregando] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  // ── Excel ──────────────────────────────────────────────────────────────────

  async function handleExcel(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setCarregando(true)
    try {
      const contatos = await lerExcel(file, todosCampos)
      setContatosExcel(contatos)
      setSelecionados(new Set())
      setNomeArquivo(file.name)
    } catch {
      alert('Erro ao ler o arquivo Excel.')
    } finally {
      setCarregando(false)
    }
  }

  function toggleSelecionado(i: number) {
    setSelecionados(prev => {
      const s = new Set(prev)
      s.has(i) ? s.delete(i) : s.add(i)
      return s
    })
  }

  // ── Manual ─────────────────────────────────────────────────────────────────

  function adicionarManual() {
    if (!nome.trim() || !numero.trim()) {
      alert('Nome e número são obrigatórios.')
      return
    }
    setContatosManuais(prev => [...prev, {
      nome: nome.trim(),
      numero: numero.trim(),
      camposExtras: { ...extras },
    }])
    setNome('')
    setNumero('')
    setExtras({})
  }

  function removerManual(i: number) {
    setContatosManuais(prev => prev.filter((_, idx) => idx !== i))
  }

  // ── Disparo ────────────────────────────────────────────────────────────────

  function iniciarDisparo() {
    const contatos = origem === 'manual'
      ? contatosManuais
      : [...selecionados].map(i => contatosExcel[i])

    if (contatos.length === 0) {
      alert('Selecione ao menos um destinatário.')
      return
    }
    if (!mensagemTemplate) {
      alert('Configure o template da mensagem em ⚙ antes de iniciar.')
      return
    }
    setContatosSelecionados(contatos)
    router.push('/enviar')
  }

  const totalSelecionados = origem === 'manual' ? contatosManuais.length : selecionados.size

  // ── Render ─────────────────────────────────────────────────────────────────

  return (
    <div className="flex flex-col min-h-screen pb-28">
      <Topbar titulo="SendZap" subtitulo="Selecione os destinatários" />

      <main className="flex-1 px-4 py-5 space-y-4">

        {/* Dropdown origem */}
        <div>
          <label className="text-xs text-gray-500 mb-1.5 block">Origem dos contatos</label>
          <select
            value={origem}
            onChange={e => setOrigem(e.target.value as Origem)}
            className="w-full bg-gray-50 border border-[#1a7a4a] rounded-xl px-3 py-2.5 text-sm text-[#1a7a4a] font-medium focus:outline-none"
          >
            <option value="lista">Lista (Excel)</option>
            <option value="manual">Manual</option>
          </select>
        </div>

        {/* ── LISTA ── */}
        {origem === 'lista' && (
          <div className="space-y-3">
            <input ref={fileRef} type="file" accept=".xlsx,.xls" onChange={handleExcel} className="hidden" />
            <button
              onClick={() => fileRef.current?.click()}
              disabled={carregando}
              className="w-full border border-[#1a7a4a] text-[#1a7a4a] rounded-xl py-2.5 text-sm flex items-center justify-center gap-2 hover:bg-[#e1f5ee] transition-colors disabled:opacity-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" strokeWidth="1.5"/>
                <polyline points="14 2 14 8 20 8" strokeWidth="1.5"/>
              </svg>
              {carregando ? 'Carregando...' : 'Selecionar arquivo Excel'}
            </button>

            {nomeArquivo && (
              <p className="text-xs text-[#1a7a4a] px-1">{nomeArquivo}</p>
            )}

            {contatosExcel.length > 0 && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{contatosExcel.length} contato(s)</span>
                  {selecionados.size > 0 && (
                    <span className="text-xs bg-[#e1f5ee] text-[#0f6e56] rounded-full px-3 py-1">
                      {selecionados.size} selecionado(s)
                    </span>
                  )}
                </div>
                <div className="divide-y divide-gray-100">
                  {contatosExcel.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => toggleSelecionado(i)}
                      className="w-full flex items-center gap-3 py-3 text-left"
                    >
                      <div className={`w-4 h-4 rounded flex items-center justify-center border flex-shrink-0 ${selecionados.has(i) ? 'bg-[#1a7a4a] border-[#1a7a4a]' : 'border-gray-300'}`}>
                        {selecionados.has(i) && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 10 10">
                            <polyline points="1.5,5 4,7.5 8.5,2.5" strokeWidth="2"/>
                          </svg>
                        )}
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${selecionados.has(i) ? 'bg-[#e1f5ee] text-[#0f6e56]' : 'bg-gray-100 text-gray-500'}`}>
                        {c.nome?.[0]?.toUpperCase() ?? '?'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-800 truncate">{c.nome}</p>
                        <p className="text-xs text-gray-400 truncate">{c.numero}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── MANUAL ── */}
        {origem === 'manual' && (
          <div className="space-y-3">
            <input
              value={nome}
              onChange={e => setNome(e.target.value)}
              placeholder="Nome do Contato"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1a7a4a]"
            />
            <input
              value={numero}
              onChange={e => setNumero(e.target.value)}
              placeholder="Número do Contato"
              type="tel"
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1a7a4a]"
            />
            {camposAdicionais.map(campo => (
              <input
                key={campo}
                value={extras[campo] ?? ''}
                onChange={e => setExtras(prev => ({ ...prev, [campo]: e.target.value }))}
                placeholder={campo}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#1a7a4a]"
              />
            ))}
            <button
              onClick={adicionarManual}
              className="w-full border border-[#1a7a4a] text-[#1a7a4a] rounded-xl py-2.5 text-sm flex items-center justify-center gap-2 hover:bg-[#e1f5ee] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <line x1="12" y1="5" x2="12" y2="19" strokeWidth="2"/>
                <line x1="5" y1="12" x2="19" y2="12" strokeWidth="2"/>
              </svg>
              Adicionar contato
            </button>

            {contatosManuais.length > 0 && (
              <div className="divide-y divide-gray-100 pt-1">
                {contatosManuais.map((c, i) => (
                  <div key={i} className="flex items-center gap-3 py-3">
                    <div className="w-8 h-8 rounded-full bg-[#e1f5ee] flex items-center justify-center text-xs font-medium text-[#0f6e56] flex-shrink-0">
                      {c.nome?.[0]?.toUpperCase() ?? '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-800 truncate">{c.nome}</p>
                      <p className="text-xs text-gray-400 truncate">{c.numero}</p>
                    </div>
                    <button onClick={() => removerManual(i)} className="text-gray-300 hover:text-gray-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2"/>
                        <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2"/>
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Botão fixo de disparo */}
      <div className="fixed bottom-16 left-0 right-0 px-4 pb-2 bg-white/90 backdrop-blur-sm max-w-md mx-auto">
        <button
          onClick={iniciarDisparo}
          className="w-full bg-[#1a7a4a] text-white py-3 rounded-xl text-sm font-medium hover:bg-[#155f3a] transition-colors"
        >
          Iniciar disparo ({totalSelecionados})
        </button>
      </div>

      <BottomNav />
    </div>
  )
}
