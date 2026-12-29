import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGS, LOCALES, localizePath, type Lang } from '../i18n';

// Les contenus sont rangés par langue : src/content/<collection>/<lang>/<slug>.md

/** Slug d'un contenu, sans le dossier de langue : « fr/immotrack » → « immotrack ». */
export function slugOf(entry: CollectionEntry<'blog' | 'projects'>) {
  return entry.id.split('/').slice(1).join('/');
}

const inLang = (id: string, lang: Lang) => id.startsWith(`${lang}/`);

/** Articles publiés, du plus récent au plus ancien (les brouillons restent visibles en dev). */
export async function getPosts(lang: Lang) {
  const posts = await getCollection('blog', ({ id, data }) => inLang(id, lang) && (import.meta.env.DEV || !data.draft));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects(lang: Lang) {
  const projects = await getCollection('projects', ({ id }) => inLang(id, lang));
  return projects.sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));
}

/** Ignore les liens vides ou « # » laissés dans le frontmatter. */
export function realUrl(url?: string) {
  return url && url !== '#' ? url : undefined;
}

export function formatDate(date: Date, lang: Lang, style: 'long' | 'short' = 'short') {
  return date.toLocaleDateString(LOCALES[lang], {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  });
}

/**
 * Chemin d'un contenu dans chaque langue. Sans traduction publiée, on renvoie vers
 * la liste de la collection dans cette langue.
 */
export async function translationPaths(collection: 'blog' | 'projects', slug: string) {
  const entries = await getCollection(collection, ({ data }) => import.meta.env.DEV || !('draft' in data && data.draft));
  return Object.fromEntries(
    LANGS.map((l) => [
      l,
      entries.some((e) => e.id === `${l}/${slug}`) ? localizePath(`/${collection}/${slug}/`, l) : localizePath(`/${collection}`, l),
    ]),
  ) as Record<Lang, string>;
}
