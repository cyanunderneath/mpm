import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const telas = [
  { nome: 'celular', viewport: { width: 375, height: 812 } },
  { nome: 'desktop', viewport: { width: 1366, height: 860 } },
];

for (const tela of telas) {
  test.describe(`página inicial, no ${tela.nome}`, () => {
    test.use({ viewport: tela.viewport });

    test('passa na checagem automática de acessibilidade (WCAG 2.2 AA)', async ({ page }) => {
      await page.goto('./');
      const resultado = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const problemas = resultado.violations.map(
        (v) => `${v.id} (${v.nodes.length}x): ${v.help} → ${v.nodes[0]?.target.join(' ')}`,
      );
      expect(problemas).toEqual([]);
    });

    test('não cria rolagem horizontal', async ({ page }) => {
      await page.goto('./');
      const sobra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(sobra).toBeLessThanOrEqual(0);
    });
  });
}

test.describe('cabeçalho no desktop', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('cabe numa linha só a partir de 1280 px', async ({ page }) => {
    await page.goto('./');
    const alturas = await page.evaluate(() => {
      const logo = document.querySelector('header .moldura > a')!.getBoundingClientRect();
      const menu = document.getElementById('menu-principal')!.getBoundingClientRect();
      return { logo: logo.top, menu: menu.top, alturaMenu: menu.height };
    });
    expect(alturas.alturaMenu).toBeLessThan(60);
    expect(Math.abs(alturas.menu - alturas.logo)).toBeLessThan(20);
  });
});

// O MPM pediu que os botões da abertura não cubram nem encostem em ninguém na foto coletiva
// (a Laura, presidenta, fica na ponta esquerda). Ou a foto vem toda abaixo do texto, ou começa
// pelo menos 48 px à direita dele.
for (const largura of [375, 768, 1024, 1100, 1280, 1366, 1440, 1536, 1920]) {
  test(`na abertura, o texto e os botões ficam longe da foto em ${largura} px`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 900 });
    await page.goto('./');
    const medidas = await page.evaluate(() => {
      const caixas = [...document.querySelectorAll('#inicio :is(h1, p, .botao)')].map((b) => b.getBoundingClientRect());
      const foto = document.querySelector('.foto-coletiva')!.getBoundingClientRect();
      return {
        direitaTexto: Math.max(...caixas.map((b) => b.right)),
        baseTexto: Math.max(...caixas.map((b) => b.bottom)),
        foto: { left: foto.left, top: foto.top },
      };
    });
    const fotoAbaixo = medidas.foto.top >= medidas.baseTexto;
    const fotoAoLado = medidas.foto.left - medidas.direitaTexto >= 48;
    expect(fotoAbaixo || fotoAoLado).toBe(true);
  });
}

test('mostra as seções da página na ordem combinada com o MPM', async ({ page }) => {
  await page.goto('./');
  const ids = await page.locator('main > section[id]').evaluateAll((els) => els.map((el) => el.id));
  expect(ids).toEqual(['inicio', 'quem-somos', 'eixos', 'campanha', 'projetos', 'participe', 'ajuda', 'contato']);
});

test('a campanha destaca o abaixo-assinado e não traz a apresentação completa', async ({ page }) => {
  await page.goto('./');
  const campanha = page.locator('#campanha');
  await expect(campanha.getByRole('link', { name: 'Assinar o abaixo-assinado' })).toHaveAttribute(
    'href',
    'https://c.org/BpyVSxsxGp',
  );
  await expect(campanha).not.toContainText('apresentação completa');
});

test('relatórios mensais ficam na área de transparência, no fim da página', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#projetos')).not.toContainText('Relatórios');
  await expect(page.locator('#transparencia').getByRole('link', { name: 'Relatórios mensais de atividades' })).toBeVisible();
});

test('nenhum link da página abre o programa de e-mail (mailto)', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
});

test('saída rápida troca a página sem deixar o site no histórico', async ({ page }) => {
  await page.route('https://www.google.com/**', (rota) =>
    rota.fulfill({ contentType: 'text/html', body: '<title>Previsão do tempo</title>' }),
  );
  await page.goto('./');
  const historicoAntes = await page.evaluate(() => history.length);
  await page.getByRole('link', { name: 'Sair rápido desta página' }).click();
  await page.waitForURL(/google\.com/);
  expect(await page.evaluate(() => history.length)).toBe(historicoAntes);
});

test('saída rápida também funciona com Shift três vezes', async ({ page }) => {
  await page.route('https://www.google.com/**', (rota) =>
    rota.fulfill({ contentType: 'text/html', body: '<title>Previsão do tempo</title>' }),
  );
  await page.goto('./');
  for (let i = 0; i < 3; i++) await page.keyboard.press('Shift');
  await page.waitForURL(/google\.com/);
});

test('a ajuda mostra o 190 antes dos outros serviços e nomeia as instituições', async ({ page }) => {
  await page.goto('./');
  const ajuda = page.locator('#ajuda');
  const textos = await ajuda.locator('h3').allTextContents();
  expect(textos[0]).toBe('Emergência ou risco imediato');
  await expect(ajuda.getByRole('link', { name: 'Ligar 190' })).toBeVisible();
  await expect(ajuda.getByRole('link', { name: 'De acordo com a Prefeitura de Belo Horizonte' })).toBeVisible();
  await expect(ajuda.getByRole('link', { name: 'Canal de denúncias da Polícia Civil de Minas Gerais' })).toBeVisible();
  await expect(ajuda.getByRole('link', { name: 'veja nossos contatos' })).toHaveAttribute('href', '#contato');
});

test('mostra os quatro eixos de atuação publicados pelo MPM', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#eixos h3')).toHaveText([
    'Combate à violência contra a mulher',
    'Cuidado com meninas e jovens em escolas e universidades',
    'Geração de emprego e renda',
    'Empoderamento cultural de mulheres',
  ]);
});

test('não mostra selos de fonte nem caixas “A confirmar” na página', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('main .selo')).toHaveCount(0);
  await expect(page.locator('main .pendencia')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText('Fonte externa');
});

test('mostra a diretoria executiva', async ({ page }) => {
  await page.goto('./');
  const diretoria = page.locator('#quem-somos');
  await expect(diretoria.getByRole('heading', { name: 'Diretoria executiva' })).toBeVisible();
  await expect(diretoria).toContainText('Presidente');
  await expect(diretoria).toContainText('Conselho fiscal');
});

test.describe('menu no celular', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('abre, fecha com Esc e devolve o foco ao botão', async ({ page }) => {
    await page.goto('./');
    const botao = page.getByRole('button', { name: 'Menu' });
    const menu = page.getByRole('navigation', { name: 'Navegação principal' });

    await expect(menu).toBeHidden();
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: 'Eixos de atuação' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(botao).toBeFocused();
  });
});

for (const botao of ['Copiar chave Pix', 'Copiar chave Pix do MPM']) {
  test(`copia a chave Pix pelo botão “${botao}”`, async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('./');
    const alvo = page.getByRole('button', { name: botao, exact: true });
    await alvo.click();
    await expect(alvo.locator('xpath=..').getByText('Chave Pix copiada')).toBeVisible();
    const copiado = await page.evaluate(() => navigator.clipboard.readText());
    expect(copiado).toBe('movimentopopulardamulher@gmail.com');
  });
}

test('a seção de contato traz e-mail, Instagram e WhatsApp', async ({ page }) => {
  await page.goto('./');
  const contato = page.locator('#contato');
  await expect(contato.getByText('movimentopopulardamulher@gmail.com')).toBeVisible();
  await expect(contato.locator('a[href="https://www.instagram.com/mpm_bh/"]')).toBeVisible();
  await expect(contato.locator('a[href="https://wa.me/5531997206963"]')).toBeVisible();
});

test('links internos levam a seções que existem', async ({ page, request }) => {
  const faltando: string[] = [];
  const conteudo = new Map<string, string>();

  await page.goto('./');
  const links = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
  for (const link of links) {
    const url = new URL(link);
    if (url.origin !== new URL(page.url()).origin || !url.pathname.startsWith('/mpm/')) continue;
    const endereco = url.origin + url.pathname;
    if (!conteudo.has(endereco)) {
      const resposta = await request.get(endereco);
      conteudo.set(endereco, resposta.ok() ? await resposta.text() : '');
    }
    const html = conteudo.get(endereco)!;
    const id = decodeURIComponent(url.hash.slice(1));
    if (!html || (id && !html.includes(`id="${id}"`))) faltando.push(`${url.pathname}${url.hash}`);
  }
  expect([...new Set(faltando)]).toEqual([]);
});

// Acessibilidade pelas regras brasileiras: ABNT NBR 17225:2025 (conformidade regular = WCAG 2.2 AA),
// eMAG 3.1 (barra de acessibilidade, atalhos, alto contraste, página de acessibilidade)
// e Lei Brasileira de Inclusão, art. 63 (símbolo de acessibilidade em destaque).
const regrasAA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const tela of telas) {
  test(`a página de acessibilidade passa na checagem automática no ${tela.nome}`, async ({ page }) => {
    await page.setViewportSize(tela.viewport);
    await page.goto('./acessibilidade/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Acessibilidade');
    const resultado = await new AxeBuilder({ page }).withTags(regrasAA).analyze();
    expect(resultado.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  });
}

test('a barra de acessibilidade traz os atalhos do eMAG e o símbolo com link para a página', async ({ page }) => {
  await page.goto('./');
  const atalhos = page.getByRole('list', { name: 'Atalhos de teclado: ir para' });
  await expect(atalhos.getByRole('link', { name: 'Conteúdo [1]' })).toHaveAttribute('accesskey', '1');
  await expect(atalhos.getByRole('link', { name: 'Menu [2]' })).toHaveAttribute('accesskey', '2');
  await expect(atalhos.getByRole('link', { name: 'Rodapé [4]' })).toHaveAttribute('accesskey', '4');
  for (const id of ['principal', 'menu', 'rodape']) await expect(page.locator(`#${id}`)).toHaveCount(1);
  const link = page.getByRole('link', { name: 'Acessibilidade', exact: true });
  await expect(link.locator('svg')).toHaveCount(1);
  await link.click();
  await expect(page).toHaveURL(/acessibilidade\/$/);
});

test('o alto contraste chega a 7:1, fica guardado e desliga no mesmo botão', async ({ page }) => {
  await page.goto('./');
  const botao = page.getByRole('button', { name: 'Alto contraste' });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-pressed', 'true');
  const resultado = await new AxeBuilder({ page }).withRules(['color-contrast-enhanced']).analyze();
  expect(resultado.violations.flatMap((v) => v.nodes.map((n) => n.target.join(' ')))).toEqual([]);

  await page.reload();
  await expect(page.locator('html')).toHaveClass(/alto-contraste/);
  await page.getByRole('button', { name: 'Alto contraste' }).click();
  await expect(page.locator('html')).not.toHaveClass(/alto-contraste/);
});

test('em 320 px (zoom de 400%) o conteúdo se reorganiza sem rolagem horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const caminho of ['./', './acessibilidade/']) {
    await page.goto(caminho);
    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra, caminho).toBeLessThanOrEqual(0);
  }
});

test('o cabeçalho fixo não esconde o item em foco ao navegar pelo teclado', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto('./');
  const escondidos: string[] = [];
  for (let i = 0; i < 80; i++) {
    await page.keyboard.press('Tab');
    const situacao = await page.evaluate(() => {
      const foco = document.activeElement as HTMLElement | null;
      if (!foco || foco === document.body) return null;
      const caixa = foco.getBoundingClientRect();
      const cabecalho = document.getElementById('menu')!.getBoundingClientRect();
      const dentroDoCabecalho = foco.closest('#menu') !== null;
      // Escondido: o cabeçalho está grudado no topo e cobre o item inteiro.
      const grudado = cabecalho.top <= 0;
      const coberto = caixa.top >= cabecalho.top && caixa.bottom <= cabecalho.bottom;
      return { texto: (foco.textContent ?? '').trim().slice(0, 40), escondido: !dentroDoCabecalho && grudado && coberto };
    });
    if (situacao?.escondido) escondidos.push(situacao.texto);
  }
  expect(escondidos).toEqual([]);
});

test('página não encontrada leva de volta ao início', async ({ page }) => {
  await page.goto('./pagina-que-nao-existe');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
  await page.getByRole('link', { name: 'Ir para o início' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Por um');
});
