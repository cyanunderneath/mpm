/**
 * Configurações gerais do site do MPM.
 * Para mudar contatos, links ou o modo de revisão, edite só este arquivo.
 */

export const site = {
  nome: 'Movimento Popular da Mulher',
  sigla: 'MPM',
  descricao:
    'Movimento de mulheres que luta pela garantia dos direitos de meninas e mulheres em Belo Horizonte e região metropolitana. Há mais de 40 anos por um feminismo popular.',

  /**
   * Modo revisão: mostra a faixa de aviso no topo e a lista de pendências no fim da página.
   * Desligado em dez. 2026, a pedido do MPM, para o protótipo ser enviado sem a parte de revisão.
   */
  modoRevisao: false,

  /**
   * Pede aos buscadores (Google etc.) para não mostrar o site. Ligado enquanto o site for protótipo;
   * mude para `false` quando ele for publicado de verdade.
   */
  naoIndexar: true,

  /**
   * Mostra as caixas "A confirmar" no meio do texto. Desligado a pedido do MPM, para a página
   * ficar limpa: no modo revisão, os pontos pendentes aparecem só na lista do fim da página.
   */
  pendenciasNoTexto: false,


  instagram: {
    usuario: 'mpm_bh',
    perfil: 'https://www.instagram.com/mpm_bh/',
    // Abre uma conversa no privado do Instagram, canal que o próprio MPM indica.
    mensagem: 'https://ig.me/m/mpm_bh',
  },

  email: 'movimentopopulardamulher@gmail.com',

  pix: {
    tipo: 'e-mail',
    chave: 'movimentopopulardamulher@gmail.com',
  },

  // Número oficial confirmado pelo MPM.
  whatsapp: {
    numero: '5531997206963',
    exibicao: '(31) 99720-6963',
  },
} as const;

/** Monta um link mailto com assunto já preenchido. Fora da página inicial: o MPM pediu para não abrir o Outlook. */
export function emailCom(assunto: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(assunto)}`;
}
