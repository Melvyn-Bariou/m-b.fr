// Données globales du site : modifiez ce fichier pour mettre à jour le contenu.
import type { ImageMetadata } from 'astro';
import { loc, type Lang, type Localized } from './i18n';

import logoCpam from './assets/logo-cpam.png';
import logoIut from './assets/logo-iut-vannes.png';
import logoBridor from './assets/logo-bridor.png';
import logoLycee from './assets/logo-lycee-joliot-curie.png';
import logoLegendre from './assets/logo-groupe-legendre.png';
import logoAnssi from './assets/logo-anssi.png';
import logoEnsibs from './assets/logo-ensibs.png';

export const SITE_TITLE = 'Melvyn Bariou';
export const SITE_DESCRIPTION: Localized = {
  fr: "Portfolio de Melvyn Bariou, apprenti ingénieur en formation à l'ENSIBS. Après un BUT Informatique, il se spécialise désormais en cybersécurité et sciences des données.",
  en: 'Portfolio of Melvyn Bariou, an apprentice engineer studying at ENSIBS. After a computer science degree (BUT Informatique), he is now specializing in cybersecurity and data science.',
};

export const SITE = {
  name: 'Melvyn Bariou',
  firstName: 'Melvyn',
  lastName: 'Bariou',
  role: {
    fr: 'Apprenti ingénieur cybersécurité et sciences des données',
    en: 'Apprentice engineer in cybersecurity and data science',
  } as Localized,
  location: { fr: 'Bretagne, France', en: 'Brittany, France' } as Localized,
  linkedin: 'https://www.linkedin.com/in/melvyn-bariou/',
};

/**
 * Vidéo de fond de l'intro (page d'accueil).
 * Déposez un fichier dans `public/` (ex. `public/videos/intro.mp4`, idéalement < 5 Mo)
 * puis indiquez son chemin ici : '/videos/intro.mp4'.
 * Laissez `null` pour garder l'animation ASCII.
 */
export const INTRO_VIDEO: string | null = null;

/** Liens de navigation (chemins sans préfixe de langue). */
export const NAV: { label: Localized; href: string }[] = [
  { label: { fr: 'À propos', en: 'About' }, href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: { fr: 'Projets', en: 'Projects' }, href: '/projects' },
  { label: 'Stack', href: '/stack' },
];

export type SocialIcon = 'github' | 'gitlab' | 'linkedin';

export const SOCIALS: { label: string; href: string; icon: SocialIcon }[] = [
  { label: 'GitHub', href: 'https://github.com/Melvyn-Bariou', icon: 'github' },
  { label: 'GitLab', href: 'https://gitlab.com/Melvyn_Bariou', icon: 'gitlab' },
  { label: 'LinkedIn', href: SITE.linkedin, icon: 'linkedin' },
];

export type TimelineItem = {
  kind: 'work' | 'school';
  org: string;
  role: Localized;
  place?: Localized;
  start: string;
  end?: string;
  /** Précision affichée après l'organisme (durée, année d'études…). */
  detail?: Localized;
  description?: Localized;
  logo?: ImageMetadata;
};

// Du plus récent au plus ancien.
export const TIMELINE: TimelineItem[] = [
  {
    kind: 'work',
    org: 'ANSSI',
    role: { fr: 'Apprenti ingénieur cyber logiciel', en: 'Apprentice cyber software engineer' },
    start: '2026',
    logo: logoAnssi,
  },
  {
    kind: 'school',
    org: 'ENSIBS',
    role: { fr: 'Cycle ingénieur Cyberdata', en: 'Engineering degree, Cyberdata track' },
    place: 'Vannes',
    start: '2026',
    detail: { fr: '3e année', en: '3rd year' },
    logo: logoEnsibs,
  },
  {
    kind: 'work',
    org: 'Assurance Maladie du Morbihan',
    role: { fr: 'Développeur web · Alternance', en: 'Web developer · Work-study' },
    place: 'Vannes',
    start: '2024',
    end: '2026',
    description: {
      fr: "Conception et développement d'une application Symfony pour le Centre national des soins à l'étranger, en remplacement d'un outil Access : cahier des charges, tests, mise en production et documentation.",
      en: 'Design and development of a Symfony application for the French national center for healthcare abroad (Centre national des soins à l’étranger), replacing an Access tool: specifications, testing, production release and documentation.',
    },
    logo: logoCpam,
  },
  {
    kind: 'school',
    org: 'IUT de Vannes',
    role: { fr: 'BUT Informatique', en: 'Bachelor of Technology in Computer Science (BUT)' },
    place: 'Vannes',
    start: '2023',
    end: '2026',
    description: {
      fr: 'Algorithmique, bases de données, réseaux, développement logiciel, mathématiques (discrètes, graphes), machine learning, deep learning, communication et projet citoyen.',
      en: 'Algorithms, databases, networking, software development, mathematics (discrete maths, graphs), machine learning, deep learning, communication and a civic project.',
    },
    logo: logoIut,
  },
  {
    kind: 'work',
    org: 'Bridor',
    role: { fr: 'Agent de production · Job d’été', en: 'Production operator · Summer job' },
    place: 'Servon-sur-Vilaine',
    start: '2023',
    end: '2023',
    logo: logoBridor,
  },
  {
    kind: 'school',
    org: 'Lycée Joliot-Curie',
    role: { fr: 'Bac général, mention Bien', en: 'French baccalauréat, with honours' },
    place: 'Rennes',
    start: '2020',
    end: '2023',
    description: {
      fr: 'Spécialités NSI, mathématiques et sciences de l’ingénieur (SI).',
      en: 'Majors in computer science (NSI), mathematics and engineering science (SI).',
    },
    logo: logoLycee,
  },
  {
    kind: 'work',
    org: 'Groupe Legendre',
    role: { fr: 'Stage d’observation · Service informatique', en: 'Observation internship · IT department' },
    place: 'Rennes',
    start: '2020',
    end: '2020',
    logo: logoLegendre,
  },
];

/** Texte affiché à la place d'un logo manquant. */
export function orgMonogram(org: string) {
  return org.length <= 6 ? org : org.split(/\s+/).map((w) => w[0]).join('').slice(0, 3).toUpperCase();
}

export function formatPeriod(item: Pick<TimelineItem, 'start' | 'end'>, now: string) {
  if (item.end === item.start) return item.start;
  return `${item.start} — ${item.end ?? now}`;
}

export type StackItem = { name: string; icon: string; usedIn: Localized };

/**
 * `icon` = nom d'export de simple-icons (https://simpleicons.org), ex. `siReact`.
 * `usedIn` = où la techno a été utilisée (projets, alternance).
 */
export const STACK: { title: Localized; items: StackItem[] }[] = [
  {
    title: { fr: 'Langages', en: 'Languages' },
    items: [
      { name: 'Python', icon: 'siPython', usedIn: 'immotrack, StegaProjet' },
      { name: 'C', icon: 'siC', usedIn: { fr: 'OS et virtualisation (ENSIBS)', en: 'OS and virtualization (ENSIBS)' } },
      { name: 'TypeScript', icon: 'siTypescript', usedIn: { fr: 'Ce site', en: 'This website' } },
      { name: 'JavaScript', icon: 'siJavascript', usedIn: 'DefIUT, Air Network Project' },
      { name: 'PHP', icon: 'siPhp', usedIn: { fr: 'Alternance, POC module de requêtage, Sporttrack Web', en: 'Work-study, Query builder POC, Sporttrack Web' } },
      { name: 'Java', icon: 'siOpenjdk', usedIn: 'API Sporttrack' },
    ],
  },
  {
    title: 'Frameworks',
    items: [
      { name: 'FastAPI', icon: 'siFastapi', usedIn: 'immotrack' },
      { name: 'Symfony', icon: 'siSymfony', usedIn: { fr: 'Alternance, POC module de requêtage', en: 'Work-study, Query builder POC' } },
      { name: 'Node.js', icon: 'siNodedotjs', usedIn: 'DefIUT, Air Network Project' },
      { name: 'React', icon: 'siReact', usedIn: 'Air Network Project' },
      { name: 'Vue.js', icon: 'siVuedotjs', usedIn: 'DefIUT' },
    ],
  },
  {
    title: { fr: 'Bases de données', en: 'Databases' },
    items: [
      { name: 'PostgreSQL', icon: 'siPostgresql', usedIn: 'immotrack' },
      { name: 'Neo4j', icon: 'siNeo4j', usedIn: 'Air Network Project' },
    ],
  },
  {
    title: { fr: 'Systèmes & outils', en: 'Systems & tools' },
    items: [
      { name: 'Linux', icon: 'siLinux', usedIn: { fr: 'OS et virtualisation (ENSIBS)', en: 'OS and virtualization (ENSIBS)' } },
      { name: 'Docker', icon: 'siDocker', usedIn: 'DefIUT' },
      { name: 'Git', icon: 'siGit', usedIn: { fr: 'Projets sur GitHub et GitLab', en: 'Projects on GitHub and GitLab' } },
    ],
  },
];

const PROJECT_STATUS: Record<'live' | 'wip' | 'archived', Localized> = {
  live: { fr: 'Terminé', en: 'Completed' },
  wip: { fr: 'En cours', en: 'In progress' },
  archived: { fr: 'Archivé', en: 'Archived' },
};

export function projectStatus(status: keyof typeof PROJECT_STATUS, lang: Lang) {
  return loc(PROJECT_STATUS[status], lang);
}
