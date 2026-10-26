/**
 * Templates de mensagem para o GRUPO 1: leads que iniciaram conversa mas NÃO testaram.
 *
 * Schedule:
 *   MSG1 - 2 horas após ter iniciado a conversa (qualquer horário)
 *   MSG2 - D+1 às 18h (Brasília)
 *   MSG3 - D+3 às 18h (Brasília)
 *   MSG4 - D+5 às 18h (Brasília)
 *
 * O fluxo PARA se o lead virar 'teste_ativo' ou 'pago'.
 */

export function grupo1Msg1(name: string | null): string {
  if (name) {
    return `${name}, vi que você não finalizou a liberação do seu teste grátis de 3 horas. 📺\n\nJá está em casa ou disponível agora? Responda "teste" aqui embaixo que libero seu acesso em 1 minuto!`
  }
  return `Vi que você não finalizou a liberação do seu teste grátis de 3 horas. 📺\n\nJá está em casa ou disponível agora? Responda "teste" aqui embaixo que libero seu acesso em 1 minuto!`
}

export function grupo1Msg2(name: string | null): string {
  if (name) {
    return `${name}, chega de passar raiva com TV travando no meio do jogo ou do filme...\n\nTemos tecnologia CDN antitravamento e servidor reserva para você NUNCA ficar sem sinal (leva menos de 2 minutos pra colocar na TV ou celular).\n\nResponda "teste" que mando seu login agora mesmo!`
  }
  return `Chega de passar raiva com TV travando no meio do jogo ou do filme...\n\nTemos tecnologia CDN antitravamento e servidor reserva para você NUNCA ficar sem sinal (leva menos de 2 minutos pra colocar na TV ou celular).\n\nResponda "teste" que mando seu login agora mesmo!`
}

export function grupo1Msg3(name: string | null): string {
  if (name) {
    return `${name}, seu teste grátis ainda está reservado aqui no painel...\n\nPor que pagar mais de 250 reais em Netflix, Premiere, Globoplay e Prime separados se você pode testar TUDO liberado em 1 só app sem compromisso?\n\nÉ só enviar "teste" que mando seu acesso na hora!`
  }
  return `Seu teste grátis ainda está reservado aqui no painel...\n\nPor que pagar mais de 250 reais em Netflix, Premiere, Globoplay e Prime separados se você pode testar TUDO liberado em 1 só app sem compromisso?\n\nÉ só enviar "teste" que mando seu acesso na hora!`
}

export function grupo1Msg4(name: string | null): string {
  if (name) {
    return `⚠️ ÚLTIMO AVISO: Seu teste reservado vai expirar!\n\n${name}, é a última vez que te mando mensagem. Faça seu teste grátis de 3h hoje e, se aprovar o sinal, garanta o plano mensal com desconto: de 29,00 por apenas 24,90!\n\nResponda "teste" agora para liberar seu acesso antes que a vaga saia do sistema!`
  }
  return `⚠️ ÚLTIMO AVISO: Seu teste reservado vai expirar!\n\nÉ a última vez que te mando mensagem. Faça seu teste grátis de 3h hoje e, se aprovar o sinal, garanta o plano mensal com desconto: de 29,00 por apenas 24,90!\n\nResponda "teste" agora para liberar seu acesso antes que a vaga saia do sistema!`
}
