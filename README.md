# Portfolio - Melvyn Bariou

My personal portfolio, built with **Astro 7** and **Tailwind CSS 4**, to showcase my projects, background and blog articles.

The design is sober and minimal: floating pill navigation, tilted photo strip, sidebar cards, timeline lists, a full-screen intro with an animated ASCII field, "story" chapters with photo cards and a footer with an ASCII portrait.

## ✨ Features

- **Static output**: zero JS by default, with small scripts for the theme toggle, the intro animation and the newsletter form (a mock-up: nothing is sent)
- **Dark/Light mode**: follows the system preference, and the choice is saved in localStorage
- **Scroll-driven animations** in CSS (`animation-timeline: view()`), with no JS and respecting `prefers-reduced-motion`
- **Native page transitions** (`@view-transition`)
- **ASCII portrait** generated at build time from `src/assets/profile.jpg` (sharp)
- **Content collections** for projects and blog posts (Markdown / MDX)
- **Bilingual**: French at the root (`/about`), English under `/en` (`/en/about`), with a FR/EN switch in the header, `hreflang` links, one RSS feed per language and a localized sitemap
- **SEO**: canonical URLs, Open Graph, sitemap and RSS feed
- **Dependency updates** with Renovate (`renovate.json`): one grouped pull request a week
- **Self-hosted font**: Inter, via Fontsource

## 📁 Project Structure

```text
├── public/                    # Static files (favicons, optional intro video)
├── src/
│   ├── assets/
│   │   ├── photos/            # Your photos for the home page strip (optional)
│   │   └── ...                # Logos, profile picture, screenshots
│   ├── components/            # UI components (Header, Footer, Intro, Polaroid…)
│   ├── content/
│   │   ├── blog/{fr,en}/      # Blog articles (Markdown / MDX), one folder per language
│   │   └── projects/{fr,en}/  # Projects (Markdown / MDX), one folder per language
│   ├── layouts/               # BaseLayout + PostLayout (articles & projects)
│   ├── lib/content.ts         # Collection helpers (language filter, sorting, dates)
│   ├── pages/[...lang]/       # /, /about, /blog, /projects, /stack, rss.xml (and the same under /en)
│   ├── pages/404.astro
│   ├── styles/global.css      # Tailwind theme, tokens, prose styles
│   ├── consts.ts              # Site data: socials, nav, timeline, stack (FR + EN)
│   ├── i18n.ts                # Languages and URL helpers
│   └── content.config.ts      # Collection schemas
└── astro.config.mjs
```

## 🚀 Commands

Requires **Node.js ≥ 22.23** (Node 24 or 26 LTS recommended).

| Command           | Action                                          |
| :---------------- | :---------------------------------------------- |
| `npm install`     | Install dependencies                            |
| `npm run dev`     | Start local dev server (`localhost:4321`)       |
| `npm run check`   | Type-check the project (`astro check`)          |
| `npm run build`   | Type-check and build for production (`./dist/`) |
| `npm run preview` | Preview the build                               |

## ✏️ Editing Content

- **Text, socials, timeline, stack**: `src/consts.ts`. Translated values are written `{ fr: '…', en: '…' }`.
- **Interface text** (buttons, titles): each page or component has a small `{ fr: {…}, en: {…} }` dictionary at the top.
- **Photo strip on the home page**: put 3 to 6 photos in `src/assets/photos/` (sorted by file name). Without photos, project screenshots are used instead.
- **Intro video**: put a video in `public/videos/intro.mp4` (ideally under 5 MB), then set `INTRO_VIDEO = '/videos/intro.mp4'` in `src/consts.ts`. By default, an animated ASCII field is displayed.
- **Colors**: the light/dark tokens at the top of `src/styles/global.css`.

### Adding a Project

Create a `.md` or `.mdx` file in `src/content/projects/fr/`, and its translation with the **same file name** in `src/content/projects/en/`:

```markdown
---
title: My Project
description: Short description
status: live # live | wip | archived
technologies: ["React", "Node.js"]
image: "../../../assets/my-screenshot.png" # optional, used as cover
demoUrl: "https://..." # optional
githubUrl: "https://..." # optional (GitHub or GitLab)
apiDocUrl: "https://..." # optional
order: 1 # optional, lower = first
featured: true # optional, shown on the home page
---
```

It automatically appears on `/`, `/about` and `/projects` (and their `/en` versions).

### Adding a Blog Post

Create a `.md` or `.mdx` file in `src/content/blog/fr/`, and its translation with the **same file name** in `src/content/blog/en/`. A post without a translation is simply missing from the other language, and the language switch then leads to the blog index:

```markdown
---
title: My Article
description: Description
pubDate: 2026-03-07
heroImage: "../../../assets/cover.jpg" # optional
draft: false # optional, true hides it in production
---
```

It automatically appears on `/`, `/blog` and in the RSS feed of its language.

## 📄 License

The **source code** (components, layouts, styles, scripts and configuration) is released under the MIT license: see the [LICENSE](LICENSE) file. You can reuse it for your own site.

The **content** is not covered by this license and remains © Melvyn Bariou, all rights reserved: the texts of the pages, the blog posts and project pages in `src/content/`, the profile picture and the screenshots.

**Logos** of schools and companies (ANSSI, ENSIBS, IUT de Vannes, Assurance Maladie, Bridor, Groupe Legendre, lycée Joliot-Curie) belong to their respective owners and are only used to illustrate my background.

---

**Created by** Melvyn Bariou
