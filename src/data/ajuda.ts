/**
 * Canais públicos de atendimento a mulheres em situação de violência.
 * Todos vêm de páginas oficiais (ids em src/data/fontes.ts). Revise os dados a cada seis meses.
 * Na página, a instituição é nomeada no texto, sem selo de fonte, a pedido do MPM.
 */
import type { FonteId } from './fontes';

export type Canal = {
  /** O que o canal resolve, em poucas palavras. */
  titulo: string;
  /** Nome em destaque: o número ou o nome do serviço. */
  destaque: string;
  texto: string;
  telefones: { numero: string; exibicao: string }[];
  /** Endereço, horário e outros dados, cada um com um rótulo curto. */
  detalhes?: { rotulo: string; texto: string }[];
  /** Frase que nomeia a instituição responsável pela informação, com link para a página oficial. */
  instituicao: { texto: string; fonte: FonteId };
  /** Ocupa a coluna da direita inteira no desktop (para o canal com mais detalhes). */
  coluna?: boolean;
};

/** Emergência fica separada, em destaque, antes dos outros canais. */
export const emergencia = {
  titulo: 'Emergência ou risco imediato',
  texto: 'Chame a Polícia Militar para pedir ajuda no local.',
  telefone: { numero: '190', exibicao: 'Ligar 190' },
};

export const canais: Canal[] = [
  {
    titulo: 'Orientação e denúncia',
    destaque: 'Ligue 180',
    texto:
      'Atende de graça, 24 horas por dia, em todo o Brasil. Orienta sobre direitos, indica serviços próximos e encaminha denúncias.',
    telefones: [{ numero: '180', exibicao: 'Ligar 180' }],
    instituicao: { texto: 'Serviço do Ministério das Mulheres', fonte: 'ligue180' },
  },
  {
    titulo: 'Denúncia anônima em Minas Gerais',
    destaque: 'Disque 181',
    texto: 'O Disque Denúncia Unificado recebe informações para investigação, 24 horas por dia, sem precisar se identificar.',
    telefones: [{ numero: '181', exibicao: 'Ligar 181' }],
    instituicao: { texto: 'Canal de denúncias da Polícia Civil de Minas Gerais', fonte: 'pcmg' },
  },
  {
    titulo: 'Acompanhamento em Belo Horizonte',
    destaque: 'Benvinda',
    coluna: true,
    texto:
      'Orientação e acompanhamento psicossocial a mulheres de 18 anos ou mais que moram em BH e vivem ou viveram violência doméstica e familiar.',
    telefones: [
      { numero: '+5531988732036', exibicao: '(31) 98873-2036' },
      { numero: '+553132774380', exibicao: '(31) 3277-4380' },
    ],
    detalhes: [
      { rotulo: 'Endereço', texto: 'Rua Hermilo Alves, 34, Santa Tereza (perto da Avenida do Contorno)' },
      { rotulo: 'Horário', texto: 'Segunda a sexta, das 8h às 17h' },
      { rotulo: 'E-mail', texto: 'ceambenvinda@pbh.gov.br' },
    ],
    instituicao: { texto: 'De acordo com a Prefeitura de Belo Horizonte', fonte: 'benvinda' },
  },
];
