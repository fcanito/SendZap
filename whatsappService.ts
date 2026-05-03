// src/lib/whatsappService.ts

export function abrirWhatsApp(numero: string, mensagem: string): void {
  let numeroLimpo = numero.replace(/\D/g, '')

  // Adiciona código do Brasil (55) se não estiver presente
  if (!numeroLimpo.startsWith('55')) {
    numeroLimpo = '55' + numeroLimpo
  }

  const url = `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagem)}`
  window.open(url, '_blank')
}
