import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../../consts';
import { LOCALES, langFromParam, langParams, loc, localizePath } from '../../i18n';
import { getPosts, slugOf } from '../../lib/content';

export const getStaticPaths = langParams;

export async function GET(context) {
  const lang = langFromParam(context.params.lang);
  const posts = await getPosts(lang);
  return rss({
    title: SITE_TITLE,
    description: loc(SITE_DESCRIPTION, lang),
    site: context.site,
    customData: `<language>${LOCALES[lang].toLowerCase()}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: localizePath(`/blog/${slugOf(post)}/`, lang),
    })),
  });
}
