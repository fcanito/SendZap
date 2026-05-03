'use client'
// src/context/AppContext.tsx

import React, { createContext, useContext, useState, useCallback } from 'react'
import { Contato, HistoricoItem } from '@/types'

interface AppContextType {
  camposFixos: string[]
  camposAdicionais: string[]
  todosCampos: string[]
  adicionarCampo: (campo: string) => void
  removerCampo: (campo: string) => void
  caminhoTemplate: string
  mensagemTemplate: string
  setTemplate: (caminho: string, mensagem: string) => void
  contatosSelecionados: Contato[]
  setContatosSelecionados: (contatos: Contato[]) => void
  historico: HistoricoItem[]
  registrarEnvio: (contato: Contato) => void
  personalizarMensagem: (contato: Contato) => string
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const camposFixos = ['Nome do Contato', 'Número do Contato']
  const [camposAdicionais, setCamposAdicionais] = useState<string[]>(['Link do Contato'])
  const [caminhoTemplate, setCaminhoTemplate] = useState('')
  const [mensagemTemplate, setMensagemTemplate] = useState('')
  const [contatosSelecionados, setContatosSelecionados] = useState<Contato[]>([])
  const [historico, setHistorico] = useState<HistoricoItem[]>([])

  const todosCampos = [...camposFixos, ...camposAdicionais]

  const adicionarCampo = useCallback((campo: string) => {
    const c = campo.trim()
    if (c && !todosCampos.includes(c)) {
      setCamposAdicionais(prev => [...prev, c])
    }
  }, [todosCampos])

  const removerCampo = useCallback((campo: string) => {
    setCamposAdicionais(prev => prev.filter(c => c !== campo))
  }, [])

  const setTemplate = useCallback((caminho: string, mensagem: string) => {
    setCaminhoTemplate(caminho)
    setMensagemTemplate(mensagem)
  }, [])

  const registrarEnvio = useCallback((contato: Contato) => {
    setHistorico(prev => [...prev, {
      nome: contato.nome,
      numero: contato.numero,
      horario: new Date(),
      enviado: true,
    }])
  }, [])

  // Substituição de variáveis no formato [Nome do Campo]
  const personalizarMensagem = useCallback((contato: Contato): string => {
    let msg = mensagemTemplate
    if (!msg) return ''
    const todos = [...camposFixos, ...camposAdicionais]
    todos.forEach(campo => {
      const valor =
        campo === 'Nome do Contato'
          ? contato.nome
          : campo === 'Número do Contato'
          ? contato.numero
          : (contato.camposExtras?.[campo] ?? '')
      // Escapa caracteres especiais do nome do campo para uso em RegExp
      const campoEscapado = campo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      msg = msg.replace(new RegExp(`\\[${campoEscapado}\\]`, 'g'), valor)
    })
    return msg
  }, [mensagemTemplate, camposAdicionais])

  return (
    <AppContext.Provider value={{
      camposFixos,
      camposAdicionais,
      todosCampos,
      adicionarCampo,
      removerCampo,
      caminhoTemplate,
      mensagemTemplate,
      setTemplate,
      contatosSelecionados,
      setContatosSelecionados,
      historico,
      registrarEnvio,
      personalizarMensagem,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp deve ser usado dentro de AppProvider')
  return ctx
}
