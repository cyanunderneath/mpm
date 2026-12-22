/**
 * De onde vem cada informação do site.
 *
 * - `mpm`: publicado ou confirmado pelo próprio MPM (Instagram @mpm_bh, materiais do link da bio,
 *   documentos e revisões enviados pelo movimento).
 * - `externa`: veio de outra instituição ou veículo. Na página, não há selo: o texto nomeia
 *   a instituição (por exemplo, "De acordo com a Prefeitura de Belo Horizonte").
 *   A lista completa aparece no fim da página no modo revisão.
 */

export type Fonte = {
  tipo: 'mpm' | 'externa';
  nome: string;
  data?: string;
  url: string;
};

export const fontes = {
  // Publicações do MPM no Instagram
  'ig-perfil': {
    tipo: 'mpm',
    nome: 'Perfil do MPM no Instagram',
    url: 'https://www.instagram.com/mpm_bh/',
  },
  'ig-eixos': {
    tipo: 'mpm',
    nome: 'Publicação “Conheça nossos eixos de atuação”',
    data: '1º jun. 2025',
    url: 'https://www.instagram.com/p/DKYJEB1tw40/',
  },
  'ig-faca-parte': {
    tipo: 'mpm',
    nome: 'Publicação “Faça parte do Movimento Popular da Mulher”',
    data: '17 nov. 2025',
    url: 'https://www.instagram.com/p/DRKJFaOlt2v/',
  },
  'ig-contribua': {
    tipo: 'mpm',
    nome: 'Publicação “Contribua com o Movimento Popular da Mulher”',
    data: '19 nov. 2025',
    url: 'https://www.instagram.com/p/DRQbE3BkWeh/',
  },
  'ig-conselho': {
    tipo: 'mpm',
    nome: 'Publicação sobre a reunião do Conselho Municipal da Mulher',
    data: '21 out. 2025',
    url: 'https://www.instagram.com/p/DQFgniLkau5/',
  },
  'ig-criancas': {
    tipo: 'mpm',
    nome: 'Publicação sobre a ação de Dia das Crianças',
    data: '19 out. 2026',
    url: 'https://www.instagram.com/p/DesgILilpmS/',
  },
  'ig-novembro-negro': {
    tipo: 'mpm',
    nome: 'Publicação sobre o Novembro Negro e o COMPIR-BH',
    data: '27 nov. 2026',
    url: 'https://www.instagram.com/p/DgQoCRDlkDe/',
  },

  // Materiais do link da bio do MPM
  'campanha-apresentacao': {
    tipo: 'mpm',
    nome: 'Apresentação da campanha “Em BH, Secretaria da Mulher já!”',
    url: 'https://drive.google.com/file/d/1SrDFr9XMf8mH8Qv7pqZlDHRTpiYlNP6G/view',
  },
  'abaixo-assinado': {
    tipo: 'mpm',
    nome: 'Abaixo-assinado “Secretaria da Mulher em BH”',
    url: 'https://c.org/BpyVSxsxGp',
  },
  cartilha: {
    tipo: 'mpm',
    nome: 'Cartilha Escola: não deixe que o machismo comece aqui',
    data: '2025',
    url: 'https://drive.google.com/file/d/1ZAnMoi1QRPEoM-2yhZQG9gD8-alfASG1/view',
  },
  relatorios: {
    tipo: 'mpm',
    nome: 'Relatórios mensais de atividades',
    url: 'https://drive.google.com/drive/folders/1jDfEKq7Iz-MvemLazJ_qvUI5XoEWUw0X',
  },

  // Fontes externas (não publicadas pelo MPM)
  'puc-sp': {
    tipo: 'externa',
    nome: 'Centro de Documentação e Informação Científica (CEDIC) da PUC-SP, Coleção Movimento de Mulheres',
    url: 'https://www5.pucsp.br/cedic/semui/colecoes/colecao-movimento-de-mulheres/COL%20MOV%20MUL%20%2813%29-compactado.pdf',
  },
  'senado-2012': {
    tipo: 'externa',
    nome: 'Senado Federal, documentos da CPMI da Violência contra a Mulher',
    data: 'abr. 2012',
    url: 'https://www.senado.gov.br/comissoes/documentos/sscepi/DOC%20VCM%20064.pdf',
  },
  'vermelho-2008': {
    tipo: 'externa',
    nome: 'Vermelho, “Ato público pela preservação do Espaço Mulher”',
    data: '21 nov. 2008',
    url: 'https://vermelho.org.br/2008/11/21/ato-publico-pela-preservacao-do-espaco-mulher/',
  },
  'almg-2012-04': {
    tipo: 'externa',
    nome: 'Assembleia Legislativa de Minas Gerais, Comissão Especial da Violência contra a Mulher',
    data: '17 abr. 2012',
    url: 'https://www.almg.gov.br/acompanhe/noticias/arquivos/2012/04/17_comissao_especial_violencia_mulher_diagnostico.html',
  },
  'vermelho-2013': {
    tipo: 'externa',
    nome: 'Vermelho, “Movimento Popular da Mulher de Belo Horizonte elege nova direção”',
    data: '22 maio 2013',
    url: 'https://vermelho.org.br/2013/05/22/movimento-popular-da-mulher-de-belo-horizonte-elege-nova-direcao/',
  },
  'sinpro-2014': {
    tipo: 'externa',
    nome: 'Sinpro Minas, “Comemoração do Dia Internacional da Mulher”',
    data: '6 mar. 2014',
    url: 'https://www.sinprominas.org.br/comemoracao-do-dia-internacional-da-mulher/',
  },
  'almg-2025-05': {
    tipo: 'externa',
    nome: 'Assembleia Legislativa de Minas Gerais, audiência sobre pobreza menstrual',
    data: '27 maio 2025',
    url: 'https://www.almg.gov.br/comunicacao/noticias/arquivos/Mulheres-cobram-efetivacao-de-lei-sobre-pobreza-menstrual/',
  },
  'pbh-v-conferencia': {
    tipo: 'externa',
    nome: 'Prefeitura de Belo Horizonte, caderno de propostas da V Conferência Municipal de Políticas para as Mulheres',
    data: 'jul. 2025',
    url: 'https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/assistencia-social-e-direitos-humanos/caderno-de-propostas_2207.pdf',
  },
  'pbh-conferencia-livre': {
    tipo: 'externa',
    nome: 'Prefeitura de Belo Horizonte',
    data: '6 ago. 2025',
    url: 'https://prefeitura.pbh.gov.br/noticias/alunas-de-bh-participam-da-conferencia-sobre-ambientes-escolares-inclusivos-para-meninas-e',
  },
  'cmbh-2025-11': {
    tipo: 'externa',
    nome: 'Câmara Municipal de Belo Horizonte',
    data: '27 nov. 2025',
    url: 'https://www.cmbh.mg.gov.br/comunica%C3%A7%C3%A3o/not%C3%ADcias/2025/11/falta-de-investimentos-%C3%A9-desafio-no-enfrentamento-%C3%A0-viol%C3%AAncia-de-g%C3%AAnero',
  },
  'almg-sempre-vivas': {
    tipo: 'externa',
    nome: 'Assembleia Legislativa de Minas Gerais, reunião preparatória do Sempre Vivas 2026',
    data: '2 dez. 2025',
    url: 'https://mediaserver.almg.gov.br/acervo/513/978/2513978.pdf',
  },
  'cmbh-2026-04': {
    tipo: 'externa',
    nome: 'Câmara Municipal de Belo Horizonte',
    data: '23 abr. 2026',
    url: 'https://www.cmbh.mg.gov.br/comunica%C3%A7%C3%A3o/not%C3%ADcias/2026/04/entidades-cobram-cria%C3%A7%C3%A3o-de-secretaria-para-mulheres-e-alertam-para',
  },
  'forum-2026-05': {
    tipo: 'externa',
    nome: 'Revista Fórum',
    data: '11 maio 2026',
    url: 'https://revistaforum.com.br/mulher/mpm-cobra-criacao-de-secretaria-da-mulher-em-bh-sem-orcamento-nao-ha-dados-qualificados-sobre-a-realidade-de-mulheres',
  },
  benvinda: {
    tipo: 'externa',
    nome: 'Prefeitura de Belo Horizonte, página do Benvinda',
    data: 'atualizada em 20 ago. 2026',
    url: 'https://prefeitura.pbh.gov.br/direitos-humanos/equipamentos/benvinda',
  },
  ligue180: {
    tipo: 'externa',
    nome: 'Ministério das Mulheres, Ligue 180',
    url: 'https://www.gov.br/mulheres/pt-br/assuntos/ligue180',
  },
  pcmg: {
    tipo: 'externa',
    nome: 'Polícia Civil de Minas Gerais, telefones de contato',
    url: 'https://policiacivil.mg.gov.br/pagina/telefones-de-contato',
  },

  // Normas de acessibilidade (página Acessibilidade)
  lbi: {
    tipo: 'externa',
    nome: 'Lei Brasileira de Inclusão (Lei 13.146/2015), art. 63',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm',
  },
  'nbr-17225': {
    tipo: 'externa',
    nome: 'Governo Digital, “Nova norma ABNT para sistemas web amplia inclusão digital de pessoas com deficiência”',
    data: '12 mar. 2025',
    url: 'https://www.gov.br/governodigital/pt-br/noticias/nova-norma-abnt-para-sistemas-web-amplia-inclusao-digital-de-pessoas-com-deficiencia',
  },
  emag: {
    tipo: 'externa',
    nome: 'Governo Digital, Modelo de Acessibilidade em Governo Eletrônico (eMAG)',
    url: 'https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/acessibilidade-digital/modelo-de-acessibilidade',
  },
} satisfies Record<string, Fonte>;

export type FonteId = keyof typeof fontes;
