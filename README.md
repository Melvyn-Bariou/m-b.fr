# Portfolio - Melvyn Bariou

My personal portfolio, built with **Astro**, to showcase my projects, experience, and blog articles.

## 🎯 Project Purpose

This portfolio is designed to:

- **Showcase my projects** with detailed pages and a home gallery
- **Share knowledge** via a blog with Markdown and MDX support
- **Deliver a smooth experience** with animations and intuitive navigation
- **Maintain content easily** by simply adding Markdown files

## ✨ Features

- ✅ **Optimal performance** - 100/100 Lighthouse score
- ✅ **SEO-friendly** - Canonical URLs, OpenGraph, Sitemap, RSS Feed
- ✅ **Dynamic content** - Projects and articles managed via Markdown
- ✅ **Dark/Light mode** - Theme persisted in localStorage
- ✅ **Animations** - Scroll reveal effects and animated particles
- ✅ **Responsive** - Mobile-first design
- ✅ **Type-safe** - Full TypeScript support

## 📁 Project Structure

```text
├── public/
│   └── fonts/              # Custom fonts
├── src/
│   ├── components/         # Reusable components
│   ├── content/
│   │   ├── blog/          # Blog articles (Markdown)
│   │   └── projects/      # Projects (Markdown)
│   ├── layouts/           # Layouts for blog and projects
│   ├── pages/
│   │   ├── index.astro    # Home page
│   │   ├── about.astro    # About page
│   │   ├── blog/          # Blog pages
│   │   └── projects/      # Project pages
│   ├── styles/            # Global CSS
│   ├── content.config.ts  # Astro collections
│   └── consts.ts          # Constants
├── astro.config.mjs       # Astro config
├── tsconfig.json
└── package.json
```

## 🚀 Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                      |
| `npm run dev`     | Start local dev server (`localhost:4321`) |
| `npm run build`   | Build for production (`./dist/`)          |
| `npm run preview` | Preview the build                         |

## 📝 Adding a Project

1. Create a `.md` file in `src/content/projects/`
2. Add the frontmatter:

```markdown
---
title: My Project
description: Short description
status: live (or wip, archived)
technologies: ["React", "Node.js"]
demoUrl: "https://..."
githubUrl: "https://..."
apiDocUrl: "https://..."
---
```

3. Write the content in Markdown
4. The project automatically appears on `/` and `/projects`

## 📚 Adding a Blog Post

1. Create a `.md` or `.mdx` file in `src/content/blog/`
2. Add the frontmatter:

```markdown
---
title: My Article
description: Description
pubDate: 2026-03-07
heroImage: (optional)
---
```

3. Write the content
4. The article automatically appears on `/blog`

## 🎨 Customization

The portfolio uses **CSS variables** for theming (light/dark):

- `--accent` - Primary color
- `--black` - Dark text
- `--gray` - Secondary text

Edit `src/styles/global.css` to customize colors and animations.

## 📄 License

MIT - See LICENSE file for details

---

**Created by** Melvyn Bariou
