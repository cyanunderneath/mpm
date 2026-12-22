# Site do MPM: regras do projeto

Site institucional do Movimento Popular da Mulher (Belo Horizonte). Astro 7 + Tailwind CSS 4, estático, publicado no GitHub Pages em `/mpm/`.

O site é **uma página só**. Páginas extras (“saiba mais”) podem existir, mas tudo o que é essencial precisa funcionar na página inicial, com o menu levando às seções por âncora.

## Idioma e voz

- Todo texto do site, código, comentários e commits em **português brasileiro**.
- Escreva com a voz do MPM: primeira pessoa do plural, “meninas e mulheres”, “feminismo popular”, “Vamos juntas!”, “Contem conosco”. Use frases que o movimento já publicou sempre que possível.
- Botões dizem o que acontece (“Convide o MPM para sua escola”, “Copiar chave Pix”), nunca “Clique aqui” ou “Saiba mais”.

## Origem das informações (regra mais importante)

- Contam como informação **do MPM**: o Instagram @mpm_bh, os materiais do link da bio e o que o movimento confirmou diretamente (revisões enviadas, ata de eleição).
- Qualquer outra fonte é **externa**: cadastre em `src/data/fontes.ts` com `tipo: 'externa'`. Na página **não há selo de fonte** (pedido do MPM): quando for preciso, o texto nomeia a instituição (“De acordo com a Prefeitura de Belo Horizonte”, “Serviço do Ministério das Mulheres”).
- Nunca invente dados, números, datas, nomes ou cargos. Quando faltar algo, deixe fora da página, registre em `src/data/pendencias.ts` e atualize `REVISAO.md`.
- Dados de atendimento (telefones, endereços) só de fonte oficial, com link para a página da instituição.
- Da ata e de outros documentos do MPM, use só nomes e cargos. Nunca publique nem versione CPF, RG, endereço, data de nascimento ou outros dados pessoais.

## Visual

- Cores e fontes estão em `src/styles/global.css` (`@theme`). Não crie cores fora dessa paleta.
- O título de cartaz (`.cartaz`) é o elemento de destaque. Use com moderação: hoje só na abertura e no bloco “Contribua”.
- Poucos ícones: só onde indicam uma ação (ligar, copiar, sair, menu, alto contraste). Exceção: o símbolo de acessibilidade na barra do topo, exigido pela Lei Brasileira de Inclusão (art. 63, § 1º). Nas listas, use o traço girassol (`.lista-traco`); para rótulos curtos, `.rotulo`; para grifar poucas palavras, `.grifo`.
- A seção “Onde buscar ajuda” (`Ajuda.astro`, com a saída rápida) está na página, antes do contato, a pedido do MPM (dez. 2026). Mantenha a ordem: saída rápida e 190 primeiro, depois os serviços públicos, e só no fim o link para os contatos do MPM. Não crie formulário para relatos de violência.
- Guardados sem publicar: a agenda (`Agenda.astro`) e a história (`src/pages/_historia.astro`).
- Sem links `mailto:` na página (abriam o Outlook sem a pessoa pedir): use `CopiarEmail.astro` ou leve à seção `#contato`.
- Na história, os anos com registro são cheios (`ano-grande`) e os sem registro, vazados (`ano-vazado`).
- Fontes hospedadas no próprio site via Fontsource. Não use Google Fonts por CDN nem embeds de terceiros (YouTube, Google Agenda) sem consentimento.

## Regras brasileiras primeiro

- Em acessibilidade, privacidade e segurança, a base são as regras brasileiras: Lei Brasileira de Inclusão (art. 63), ABNT NBR 17225:2025 (conformidade regular = WCAG 2.2 AA), eMAG 3.1, LGPD e guias da ANPD. Exemplos de fora (GOV.UK, WCAG, NNEDV) entram como complemento.
- A barra de acessibilidade (`BarraAcessibilidade.astro`) segue o eMAG: atalhos 1 conteúdo, 2 menu, 4 rodapé (o 3 é da busca, que o site não tem), alto contraste de 7:1 e link para a página `/acessibilidade/`. Mantenha os ids `principal`, `menu` e `rodape` em todas as páginas.
- Ao mudar atalhos, recursos ou testes de acessibilidade, atualize `src/pages/acessibilidade.astro`.
- O site não usa cookies nem rastreadores; por isso não tem aviso de cookies. Se algum dia usar, siga o guia de cookies da ANPD.

## Qualidade

- `npm run build` precisa passar sem erros (inclui `astro check`).
- `npm test` precisa passar: acessibilidade WCAG 2.2 AA (axe) no celular e no desktop, sem rolagem horizontal.
- Ao mudar o visual, confira no navegador em 375 px e 1366 px.
- Revise interfaces com as Web Interface Guidelines da Vercel (skill `web-design-guidelines`).

## Onde editar

- Contatos, Pix, modo revisão: `src/config.ts`
- Eixos: `src/data/eixos.ts` · Diretoria: `src/data/diretoria.ts` · Ajuda: `src/data/ajuda.ts` · História guardada: `src/data/trajetoria.ts`
- Páginas: `src/pages/` (início, acessibilidade e 404; `_historia.astro` não é publicada)
- Fontes: `src/data/fontes.ts` · Pendências: `src/data/pendencias.ts`
