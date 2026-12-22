/**
 * O que ainda precisa ser confirmado com o MPM antes de o site sair do modo revisão.
 * Os itens aparecem na lista do fim da página (modo revisão) e, se `pendenciasNoTexto` estiver ligado
 * em src/config.ts, também no ponto marcado com <Confirmar id="...">.
 * Ao resolver um item, atualize o conteúdo e apague a linha daqui (e o <Confirmar>, se houver).
 */

export type Pendencia = {
  secao: string;
  /** id da seção da página onde o item aparece */
  ancora: string;
  /** Página onde o item aparece, a partir da raiz do site (ex.: 'historia/'). Sem ela, é a página inicial. */
  pagina?: string;
  texto: string;
};

export const pendencias = {
  logo: {
    secao: 'Imagens',
    ancora: 'inicio',
    texto:
      'Arquivo do logo em alta resolução (SVG ou PNG grande). O site usa uma versão pequena (160 px), tirada do modelo anterior; a foto do perfil no Instagram é ainda menor (150 px).',
  },
} satisfies Record<string, Pendencia>;

export type PendenciaId = keyof typeof pendencias;
