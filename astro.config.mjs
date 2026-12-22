// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// O site é publicado no GitHub Pages da conta que roda o workflow (ex.: https://v-rogana.github.io/mpm/).
// SITE_URL vem do workflow, com o endereço dessa conta; sem ele, vale o endereço da v-rogana.
// Se o MPM passar a usar um domínio próprio, troque `site` pelo domínio e apague `base`.
// BASE_PATH permite publicar em outro endereço: a nova versão sai em /mpm/nova (ver o workflow).
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://v-rogana.github.io',
  base: process.env.BASE_PATH ?? '/mpm',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
