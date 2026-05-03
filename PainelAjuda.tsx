'use client'
// src/components/PainelAjuda.tsx

interface Props { onClose: () => void }

const passos = [
  { n: '1', titulo: 'Configure ⚙ antes de iniciar', desc: 'Defina os campos e selecione o template da mensagem (.docx).' },
  { n: '2', titulo: 'Escolha os destinatários', desc: 'Manual (digitar) ou Lista (Excel). Selecione para quem enviar.' },
  { n: '3', titulo: 'Revise e envie', desc: 'A mensagem é personalizada automaticamente. Edite se quiser e abra no WhatsApp.' },
  { n: '4', titulo: 'Consulte o histórico', desc: 'Acompanhe os envios da sessão. O histórico é perdido ao fechar o app.' },
]

export default function PainelAjuda({ onClose }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-t-2xl p-6 shadow-xl" onClick={e => e.stopPropagation()}>
        <div className="w-9 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
        <h2 className="text-lg font-medium text-gray-800 mb-4">Como usar o SendZap</h2>
        <div className="space-y-1">
          {passos.map((p, i) => (
            <div key={p.n} className={`flex gap-3 py-3 ${i < passos.length - 1 ? 'border-b border-gray-100' : ''}`}>
              <div className="w-6 h-6 rounded-full bg-[#1a7a4a] text-white text-xs font-medium flex items-center justify-center flex-shrink-0 mt-0.5">
                {p.n}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">{p.titulo}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={onClose}
          className="mt-5 w-full bg-[#1a7a4a] text-white py-3 rounded-xl text-sm font-medium hover:bg-[#155f3a] transition-colors"
        >
          Entendido
        </button>
      </div>
    </div>
  )
}
