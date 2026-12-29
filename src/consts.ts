// Données globales du site : modifiez ce fichier pour mettre à jour le contenu.
import type { ImageMetadata } from 'astro';

import logoCpam from './assets/logo-cpam.png';
import logoIut from './assets/logo-iut-vannes.png';
import logoBridor from './assets/logo-bridor.png';
import logoLycee from './assets/logo-lycee-joliot-curie.png';
import logoLegendre from './assets/logo-groupe-legendre.png';
import logoAnssi from './assets/logo-anssi.png';
import logoEnsibs from './assets/logo-ensibs.png';

export const SITE_TITLE = 'Melvyn Bariou';
export const SITE_DESCRIPTION =
  "Portfolio de Melvyn Bariou, apprenti ingénieur en formation à l'ENSIBS. Après un BUT Informatique, il se spécialise désormais en cybersécurité et sciences des données.";

export const SITE = {
  name: 'Melvyn Bariou',
  firstName: 'Melvyn',
  lastName: 'Bariou',
  role: 'Apprenti ingénieur cybersécurité et sciences des données',
  location: 'Bretagne, France',
  linkedin: 'https://www.linkedin.com/in/melvyn-bariou/',
};

/**
 * Vidéo de fond de l'intro (page d'accueil).
 * Déposez un fichier dans `public/` (ex. `public/videos/intro.mp4`, idéalement < 5 Mo)
 * puis indiquez son chemin ici : '/videos/intro.mp4'.
 * Laissez `null` pour garder l'animation ASCII.
 */
export const INTRO_VIDEO: string | null = null;

export const NAV = [
  { label: 'À propos', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Projets', href: '/projects' },
  { label: 'Stack', href: '/stack' },
] as const;

export type SocialIcon = 'github' | 'gitlab' | 'linkedin';

export const SOCIALS: { label: string; href: string; icon: SocialIcon }[] = [
  { label: 'GitHub', href: 'https://github.com/Melvyn-Bariou', icon: 'github' },
  { label: 'GitLab', href: 'https://gitlab.com/Melvyn_Bariou', icon: 'gitlab' },
  { label: 'LinkedIn', href: SITE.linkedin, icon: 'linkedin' },
];

export type TimelineItem = {
  kind: 'work' | 'school';
  org: string;
  role: string;
  place?: string;
  start: string;
  end?: string;
  /** Précision affichée après l'organisme (durée, année d'études…). */
  detail?: string;
  description?: string;
  logo?: ImageMetadata;
};

// Du plus récent au plus ancien.
export const TIMELINE: TimelineItem[] = [
  {
    kind: 'work',
    org: 'ANSSI',
    role: 'Apprenti ingénieur cyber logiciel',
    start: '2026',
    logo: logoAnssi,
  },
  {
    kind: 'school',
    org: 'ENSIBS',
    role: 'Cycle ingénieur Cyberdata',
    place: 'Vannes',
    start: '2026',
    detail: '3e année',
    logo: logoEnsibs,
  },
  {
    kind: 'work',
    org: 'Assurance Maladie du Morbihan',
    role: 'Développeur web · Alternance',
    place: 'Vannes',
    start: '2024',
    end: '2026',
    description:
      "Conception et développement d'une application Symfony pour le Centre national des soins à l'étranger, en remplacement d'un outil Access : cahier des charges, tests, mise en production et documentation.",
    logo: logoCpam,
  },
  {
    kind: 'school',
    org: 'IUT de Vannes',
    role: 'BUT Informatique',
    place: 'Vannes',
    start: '2023',
    end: '2026',
    description:
      'Algorithmique, bases de données, réseaux, développement logiciel, mathématiques (discrètes, graphes), machine learning, deep learning, communication et projet citoyen.',
    logo: logoIut,
  },
  {
    kind: 'work',
    org: 'Bridor',
    role: 'Agent de production · Job d’été',
    place: 'Servon-sur-Vilaine',
    start: '2023',
    end: '2023',
    logo: logoBridor,
  },
  {
    kind: 'school',
    org: 'Lycée Joliot-Curie',
    role: 'Bac général, mention Bien',
    place: 'Rennes',
    start: '2020',
    end: '2023',
    description: 'Spécialités NSI, mathématiques et sciences de l’ingénieur (SI).',
    logo: logoLycee,
  },
  {
    kind: 'work',
    org: 'Groupe Legendre',
    role: 'Stage d’observation · Service informatique',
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

export function formatPeriod(item: Pick<TimelineItem, 'start' | 'end'>, now = 'aujourd’hui') {
  if (item.end === item.start) return item.start;
  return `${item.start} — ${item.end ?? now}`;
}

export type StackItem = { name: string; icon: string; usedIn: string };

/**
 * `icon` = nom d'export de simple-icons (https://simpleicons.org), ex. `siReact`.
 * `usedIn` = où la techno a été utilisée (projets, alternance).
 */
export const STACK: { title: string; items: StackItem[] }[] = [
  {
    title: 'Langages',
    items: [
      { name: 'Python', icon: 'siPython', usedIn: 'immotrack, StegaProjet' },
      { name: 'C', icon: 'siC', usedIn: 'OS et virtualisation (ENSIBS)' },
      { name: 'TypeScript', icon: 'siTypescript', usedIn: 'Ce site' },
      { name: 'JavaScript', icon: 'siJavascript', usedIn: 'DefIUT, Air Network Project' },
      { name: 'PHP', icon: 'siPhp', usedIn: 'Alternance, POC module de requêtage, Sporttrack Web' },
      { name: 'Java', icon: 'siOpenjdk', usedIn: 'API Sporttrack' },
    ],
  },
  {
    title: 'Frameworks',
    items: [
      { name: 'FastAPI', icon: 'siFastapi', usedIn: 'immotrack' },
      { name: 'Symfony', icon: 'siSymfony', usedIn: 'Alternance, POC module de requêtage' },
      { name: 'Node.js', icon: 'siNodedotjs', usedIn: 'DefIUT, Air Network Project' },
      { name: 'React', icon: 'siReact', usedIn: 'Air Network Project' },
      { name: 'Vue.js', icon: 'siVuedotjs', usedIn: 'DefIUT' },
    ],
  },
  {
    title: 'Bases de données',
    items: [
      { name: 'PostgreSQL', icon: 'siPostgresql', usedIn: 'immotrack' },
      { name: 'Neo4j', icon: 'siNeo4j', usedIn: 'Air Network Project' },
    ],
  },
  {
    title: 'Systèmes & outils',
    items: [
      { name: 'Linux', icon: 'siLinux', usedIn: 'OS et virtualisation (ENSIBS)' },
      { name: 'Docker', icon: 'siDocker', usedIn: 'DefIUT' },
      { name: 'Git', icon: 'siGit', usedIn: 'Projets sur GitHub et GitLab' },
    ],
  },
];

export const PROJECT_STATUS: Record<'live' | 'wip' | 'archived', string> = {
  live: 'Terminé',
  wip: 'En cours',
  archived: 'Archivé',
};
