// src/types/index.ts

export interface Contato {
  nome: string
  numero: string
  camposExtras: Record<string, string>
}

export interface HistoricoItem {
  nome: string
  numero: string
  horario: Date
  enviado: boolean
}

export type OrigemContato = 'manual' | 'lista'
