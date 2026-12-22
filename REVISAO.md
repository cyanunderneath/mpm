# Revisão do conteúdo com o MPM

> Site publicado em https://v-rogana.github.io/mpm/ (branch `main`).
> Protótipo para revisão em https://v-rogana.github.io/mpm/nova/ (branch `nova-versao`).

Este site está em **modo revisão** (`modoRevisao: true` em `src/config.ts`). Nesse modo:

- uma faixa amarela no topo avisa que é uma versão para revisão;
- a lista do que falta confirmar aparece no fim da página;
- os buscadores são orientados a não indexar o site (`noindex`).

As caixas “A confirmar” no meio do texto estão desligadas (`pendenciasNoTexto: false`), para a página ficar limpa. Quando o MPM aprovar tudo, mude `modoRevisao` para `false`.

## Como as informações são tratadas

| Origem | Como aparece no site |
| --- | --- |
| O que o MPM publicou (Instagram @mpm_bh, materiais do link da bio) ou confirmou diretamente (revisões, ata) | Texto normal, na voz do MPM |
| Outras instituições (Polícia Civil, Câmara Municipal) | Sem selo. O texto nomeia a instituição: “segundo dados da Polícia Civil”, “como o MPM apontou na Câmara Municipal” |
| O que ainda não foi confirmado | Fica fora da página e entra na lista abaixo |

A lista central de fontes fica em `src/data/fontes.ts`; a de pendências, em `src/data/pendencias.ts`.

## Pontos a confirmar

1. **Logo em alta resolução** (SVG ou PNG grande). O site usa uma versão pequena (160 px), tirada do modelo anterior. A foto do perfil no Instagram foi conferida, mas só existe em 150 px, menor que a atual.

### Resolvidos em dez. 2026

- **Banco de currículos:** fica sem detalhes por ora, com o texto da publicação dos eixos no Instagram.
- **Nome oficial:** o nome registrado na ata não precisa aparecer no site.

## Ajustes finais do MPM: o que foi aplicado

| Item | O que mudou |
| --- | --- |
| 1. Página inicial | Abaixo de 1280 px a foto coletiva vem inteira embaixo do texto; acima disso, texto e foto ficam em colunas separadas, com respiro, e a foto não tem mais degradê na borda (ele apagava o rosto da Laura). Testado de 375 a 1920 px. |
| 2. Diretoria executiva | Nomes e cargos conforme a lista enviada pelo MPM em dez. 2026 (nomes curtos), com conselho fiscal e suplentes. |
| 3. Eixos | Um item só para “Atendimento jurídico e psicológico”. Convite e Pix com botão de copiar logo abaixo do fundo de amparo. Atividades artísticas e teatrais mantidas, com o convite para ver os encontros no Instagram. Banco de currículos mantido como no Instagram. |
| 4. Campanha | Sem selo de fonte. Abaixo-assinado em destaque, num painel com o botão amarelo “Assinar o abaixo-assinado”; “Construa a campanha com a gente” ao lado, como link simples. A apresentação completa saiu da página (vai para o site da campanha). |
| 5. Projetos | Elas Fazem Acontecer: “Ver vídeos do projeto no Instagram” no lugar da inscrição. Pé na Escola: botão “Convide o MPM para sua escola” leva à seção de contato, com o e-mail visível ao lado. Nenhum link `mailto:` na página (ele abria o Outlook): o e-mail aparece com botão “Copiar e-mail”. |
| 6. Materiais | Só a “Cartilha Escola: não deixe que o machismo comece aqui”. Os relatórios mensais foram para a área “Transparência”, no rodapé. |
| 7. Participe | Título “Participe do movimento”. “Entre em contato conosco” leva à seção de contato. Pé na Escola com o texto sugerido. “Escrever uma proposta”. Doação pelo Pix sem titular nem CNPJ. |
| 8. Trajetória | Linha do tempo fora do ar (veja “História guardada” abaixo). |
| 9. Agenda | Seção e quadro fora da página. O componente continua guardado (veja abaixo). |
| 10. Onde buscar ajuda | De volta à página (antes do contato) e ao menu (“Buscar ajuda”), a pedido do MPM. Saída rápida no topo, 190 em destaque, depois Ligue 180, Disque 181 (“Canal de denúncias da Polícia Civil de Minas Gerais”) e Benvinda (“De acordo com a Prefeitura de Belo Horizonte”). |
| 11. Contato | Seção “Fale com o MPM” com e-mail, Instagram e WhatsApp. Sem CNPJ, endereço ou titular do Pix. |
| 12. Geral | Nenhum selo “Fonte externa” ou “Do MPM” na página. |

A pasta dos **relatórios mensais** no Google Drive estava compartilhada como “qualquer pessoa com o link: leitor” na revisão de 06/12. Em 16/12 não foi possível conferir de novo pelo conector do Drive: confira em Compartilhar > Acesso geral.

## Decisões tomadas sem consulta (revise se discordar)

- **Página única.** Todo o conteúdo está na página inicial, na ordem: abertura, quem somos, eixos, campanha, projetos, participe e contato.
- **Agenda fora da página**, a pedido do MPM. “Onde buscar ajuda” voltou à página na revisão de dez. 2026.
- **Menos ícones.** Os ícones decorativos saíram dos eixos, do Participe e dos materiais. Ficaram só os que indicam uma ação: telefone nos botões de ligar, copiar no botão do Pix, saída na saída rápida e os do menu.
- **Quem somos:** a primeira frase do texto já aprovado (“Somos um movimento de mulheres que luta pela garantia dos nossos direitos”) virou o destaque da seção, e o resto do texto ficou em duas colunas. Os conselhos ficaram ao lado, e a diretoria num painel próprio.
- **Contato na cor girassol**, logo antes do rodapé, para ser fácil de achar.
- **Sem vídeo do YouTube nem Google Agenda embutidos**, e por isso sem aviso de cookies. Os conteúdos externos abrem por link.
- **Fontes tipográficas hospedadas no próprio site** (sem Google Fonts), pelo mesmo motivo.
- **Foto da militante** estava espelhada no material original (a frase da camiseta aparecia invertida). O site mostra a foto desespelhada.

## Antes de publicar de verdade

Combinado com o MPM em dez. 2026: o protótipo vai primeiro para a aprovação da presidenta; estas melhorias ficam para o final.

1. **Aviso de privacidade curto no rodapé** (LGPD, art. 6º, VI, e art. 9º): o site não coleta dados nem usa cookies; o GitHub, que hospeda o site, registra as visitas; WhatsApp, Instagram e o abaixo-assinado têm regras próprias; o alto contraste fica guardado só no navegador.
2. **Rastro digital em “Onde buscar ajuda”:** explicar que a saída rápida não apaga o histórico, como usar a navegação anônima e apagar só as entradas do site (referências: Women's Aid, NNEDV).
3. **Saída rápida no padrão do GOV.UK:** link escondido logo no topo para leitores de tela e camada que cobre a tela no clique.
4. **sitemap.xml e robots.txt**, quando o site puder aparecer no Google.
5. **Estilo de impressão** para a lista de serviços públicos.
6. **Fotos sem localização (EXIF)** antes de publicar.
7. **Ligar a busca:** mudar `naoIndexar` para `false` em `src/config.ts`.

## Acessibilidade (dez. 2026)

Seguindo as regras brasileiras: barra de acessibilidade do eMAG (atalhos 1, 2 e 4, alto contraste de 7:1 e link para a página de acessibilidade), símbolo de acessibilidade em destaque (Lei Brasileira de Inclusão, art. 63, § 1º) e página `/acessibilidade/`. Testes novos: página de acessibilidade no celular e no desktop, contraste de 7:1 com o alto contraste ligado, tela de 320 px (zoom de 400%) sem rolagem lateral e foco nunca escondido pelo cabeçalho fixo (ABNT NBR 17225, itens 5.1.3 e 5.12). Falta teste com pessoas que usam leitor de tela.

## Guardado para depois

### Ideia para o futuro: correntes teóricas

O MPM quer, mais adiante, uma parte explicando as correntes teóricas feministas do movimento. Ainda não há texto; quando houver, ele deve vir do próprio MPM.

### Agenda e Onde buscar ajuda

- **Agenda:** `src/components/Agenda.astro`. Mostra um aviso enquanto não houver datas; para listar encontros, preencha `encontros` no próprio arquivo.
- **Onde buscar ajuda:** `src/components/Ajuda.astro`, dados em `src/data/ajuda.ts`. Saída rápida (botão e Shift três vezes), 190 em destaque, Ligue 180, Disque 181 e Benvinda, com a instituição nomeada em cada um. A seção não diz “fale com o MPM para receber apoio”, porque o MPM orienta indicar primeiro os canais públicos e acolher quem chegar, sem sair buscando casos.

Para voltar com qualquer uma delas, importe o componente em `src/pages/index.astro` (a ajuda também precisa do item “Buscar ajuda” no menu, em `Cabecalho.astro`) e devolva os testes que saíram junto (veja o histórico do git).

### História

A linha do tempo saiu do site a pedido do MPM, até as informações serem confirmadas com outras integrantes. O trabalho continua no repositório:

- página: `src/pages/_historia.astro` (o `_` no começo do nome faz o Astro não publicar a página);
- dados: `src/data/trajetoria.ts`, com capítulos de 1983 a 2026 e as fontes de cada registro;
- componentes: `src/components/ReguaDosAnos.astro` e `src/components/HistoriaResumo.astro`.

Para voltar a publicar, renomeie a página para `historia.astro`, confirme os registros com o MPM e coloque o link no menu.

Pistas que não consegui confirmar:

- 1989: uma nova presidenta eleita, segundo artigo da *Revista Iberoamericana de Bioética* (nº 16, 2021). Não consegui abrir o texto.
- Data de 03/09/1985 como abertura do CNPJ, segundo sites de consulta de empresas. Pode ser a data do cadastro, não da fundação.
- Acervo “Vermelho Carmim” (Fiocruz Minas), sobre o feminismo mineiro: pode ter registros dos anos 1980 e 1990.

## Fontes externas usadas na página

- Câmara Municipal de BH (23/4/2026): BH como única entre as dez maiores cidades sem secretaria da mulher.

As fontes do que está guardado continuam em `src/data/fontes.ts`: Ministério das Mulheres, Prefeitura de BH e Polícia Civil (ajuda); PUC-SP, Senado, Assembleia Legislativa, Vermelho, Sinpro Minas e Revista Fórum (história).
