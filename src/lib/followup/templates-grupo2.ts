/**
 * Templates de mensagem para o GRUPO 2: leads que testaram mas NÃO compraram.
 *
 * Schedule:
 *   MSG1 - 1 hora após virar teste (qualquer horário)
 *   MSG2 - 3 horas após virar teste (qualquer horário)
 *   MSG3 - D+1 às 19h (Brasília)
 *   MSG4 - D+3 às 19h (Brasília)
 *   MSG5 - D+5 às 19h (Brasília)
 *   MSG6 - D+7 às 19h (Brasília)
 *
 * O fluxo PARA se o lead virar 'pago'.
 */

export function grupo2Msg1(name: string | null): string {
  if (name) {
    return `E aí, ${name}. O sinal tá rodando 100% liso aí na sua tela? 📺\n\nSe quiser já deixar seu acesso mensal garantido pra não cortar no meio da programação quando o teste de 3h acabar, digite "sim" que já libero sua ativação!`
  }
  return `E aí, o sinal tá rodando 100% liso aí na sua tela? 📺\n\nSe quiser já deixar seu acesso mensal garantido pra não cortar no meio da programação quando o teste de 3h acabar, digite "sim" que já libero sua ativação!`
}

export function grupo2Msg2(name: string | null): string {
  if (name) {
    return `⏰ ${name}, seu teste de 3 horas acabou de encerrar!\n\nMas não precisa configurar tudo de novo: seu login já está salvo no nosso servidor. Para manter todos os canais, filmes e séries liberados agora mesmo por apenas 29,00/mês, responda "sim" aqui embaixo!`
  }
  return `⏰ Seu teste de 3 horas acabou de encerrar!\n\nMas não precisa configurar tudo de novo: seu login já está salvo no nosso servidor. Para manter todos os canais, filmes e séries liberados agora mesmo por apenas 29,00/mês, responda "sim" aqui embaixo!`
}

export function grupo2Msg3(name: string | null): string {
  if (name) {
    return `${name}, seu login ainda está pré-configurado no nosso servidor, mas vai ser excluído do painel em breve.\n\nPor menos de 1 real por dia (apenas 29,00/mês sem fidelidade), você mantém todos os canais, filmes e séries liberados sem travar.\n\nResponda "sim" aqui para reativar seu acesso agora!`
  }
  return `Seu login ainda está pré-configurado no nosso servidor, mas vai ser excluído do painel em breve.\n\nPor menos de 1 real por dia (apenas 29,00/mês sem fidelidade), você mantém todos os canais, filmes e séries liberados sem travar.\n\nResponda "sim" aqui para reativar seu acesso agora!`
}

export function grupo2Msg4(name: string | null): string {
  if (name) {
    return `${name}, já fez a conta de quanto custa assinar Netflix, Premiere, Prime Video, Globoplay e HBO separados? Passa fácil de 250 reais por mês.\n\nAqui você tem TODOS eles + todos os canais fechados em 1 só aplicativo por apenas 29,00.\n\nResponda "sim" que libero seu sinal novamente em 1 minuto!`
  }
  return `Já fez a conta de quanto custa assinar Netflix, Premiere, Prime Video, Globoplay e HBO separados? Passa fácil de 250 reais por mês.\n\nAqui você tem TODOS eles + todos os canais fechados em 1 só aplicativo por apenas 29,00.\n\nResponda "sim" que libero seu sinal novamente em 1 minuto!`
}

export function grupo2Msg5(name: string | null): string {
  if (name) {
    return `${name}, vai passar raiva com sinal travando na hora do jogo ou do filme?\n\nVocê já testou e viu que nossa tecnologia CDN roda 100% liso.\n\nPara reativar seu mesmo login agora por 29,00/mês, responda "sim" (para cartão/link) ou faça o PIX direto na chave abaixo e me envie o comprovante:\n\n🔑 Chave PIX (Celular): 22981219223`
  }
  return `Vai passar raiva com sinal travando na hora do jogo ou do filme?\n\nVocê já testou e viu que nossa tecnologia CDN roda 100% liso.\n\nPara reativar seu mesmo login agora por 29,00/mês, responda "sim" (para cartão/link) ou faça o PIX direto na chave abaixo e me envie o comprovante:\n\n🔑 Chave PIX (Celular): 22981219223`
}

export function grupo2Msg6(name: string | null): string {
  if (name) {
    return `⚠️ ÚLTIMO AVISO: Desconto exclusivo liberado!\n\n${name}, é minha última mensagem. Para não falar que não tentei de tudo, baixei o valor para você não ficar de fora: de 29,00 por apenas 24,90 fechando hoje!\n\nAproveite antes que expire:\n🔑 Chave PIX (Celular): 22981219223\n\nEnvie o comprovante aqui assim que pagar para ativar seu acesso imediatamente.`
  }
  return `⚠️ ÚLTIMO AVISO: Desconto exclusivo liberado!\n\nÉ minha última mensagem. Para não falar que não tentei de tudo, baixei o valor para você não ficar de fora: de 29,00 por apenas 24,90 fechando hoje!\n\nAproveite antes que expire:\n🔑 Chave PIX (Celular): 22981219223\n\nEnvie o comprovante aqui assim que pagar para ativar seu acesso imediatamente.`
}
