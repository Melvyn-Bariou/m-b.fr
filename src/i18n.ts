// Langues du site. Le français est servi à la racine (/about), l'anglais sous /en (/en/about).

export const LANGS = ['fr', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'fr';

/** Locale BCP 47, pour les dates et l'attribut hreflang. */
export const LOCALES: Record<Lang, string> = { fr: 'fr-FR', en: 'en-US' };
/** Locale Open Graph. */
export const OG_LOCALES: Record<Lang, string> = { fr: 'fr_FR', en: 'en_US' };
/** Libellé court du sélecteur de langue. */
export const LANG_LABELS: Record<Lang, string> = { fr: 'FR', en: 'EN' };
export const LANG_NAMES: Record<Lang, string> = { fr: 'Français', en: 'English' };

/** Texte identique dans toutes les langues, ou traduit langue par langue. */
export type Localized = string | Record<Lang, string>;

export function loc(value: Localized, lang: Lang): string {
  return typeof value === 'string' ? value : value[lang];
}

/** Langue d'une page, d'après son URL. */
export function getLang(url: URL): Lang {
  const first = url.pathname.split('/')[1];
  return (LANGS as readonly string[]).includes(first) && first !== DEFAULT_LANG ? (first as Lang) : DEFAULT_LANG;
}

/** Chemin sans préfixe de langue : /en/about → /about. */
export function stripLang(pathname: string): string {
  const parts = pathname.split('/');
  if ((LANGS as readonly string[]).includes(parts[1]) && parts[1] !== DEFAULT_LANG) parts.splice(1, 1);
  return parts.join('/') || '/';
}

/** Préfixe un chemin du site par la langue : /about → /en/about. */
export function localizePath(path: string, lang: Lang): string {
  const clean = stripLang(path);
  if (lang === DEFAULT_LANG) return clean;
  return clean === '/' ? `/${lang}/` : `/${lang}${clean}`;
}

/** Paramètres de getStaticPaths pour une route src/pages/[...lang]/… */
export function langParams() {
  return LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang } }));
}

/** Langue d'après le paramètre [...lang] d'une route. */
export function langFromParam(param: string | undefined): Lang {
  return (LANGS as readonly string[]).includes(param ?? '') ? (param as Lang) : DEFAULT_LANG;
}
