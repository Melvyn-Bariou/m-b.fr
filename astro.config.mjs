// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://m-b.fr',
  integrations: [
    mdx(),
    // Annonce les deux langues de chaque page (le français à la racine, l'anglais sous /en).
    sitemap({ i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } } }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
