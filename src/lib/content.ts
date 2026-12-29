import { getCollection } from 'astro:content';

/** Articles publiés, du plus récent au plus ancien (les brouillons restent visibles en dev). */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getProjects() {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));
}

/** Ignore les liens vides ou « # » laissés dans le frontmatter. */
export function realUrl(url?: string) {
  return url && url !== '#' ? url : undefined;
}

export function formatDate(date: Date, style: 'long' | 'short' = 'short') {
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  });
}
