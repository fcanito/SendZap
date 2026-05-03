// src/lib/excelService.ts
import * as XLSX from 'xlsx'
import { Contato } from '@/types'

export async function lerExcel(file: File, camposEsperados: string[]): Promise<Contato[]> {
  const buffer = await file.arrayBuffer()
  const wb = XLSX.read(buffer, { type: 'array' })
  const sheet = wb.Sheets[wb.SheetNames[0]]
  const rows: Record<string, string>[] = XLSX.utils.sheet_to_json(sheet, { defval: '' })

  return rows
    .filter(row => row['Nome do Contato'] || row['Número do Contato'])
    .map(row => {
      const extras: Record<string, string> = {}
      for (const campo of camposEsperados) {
        if (campo !== 'Nome do Contato' && campo !== 'Número do Contato') {
          extras[campo] = String(row[campo] ?? '')
        }
      }
      return {
        nome: String(row['Nome do Contato'] ?? ''),
        numero: String(row['Número do Contato'] ?? ''),
        camposExtras: extras,
      }
    })
}
