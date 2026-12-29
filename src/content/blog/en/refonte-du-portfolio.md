---
title: "I rebuilt my portfolio"
description: "A cleaner design, a bilingual site, cards that react to the cursor and dependencies that update themselves: behind the scenes of the new version."
pubDate: "2026-12-29"
---

My old portfolio had aged faster than I expected. It mixed Astro with React components, showed a contact form that sent nothing, a FR/EN button that translated nothing, and a "Download my CV" link that went nowhere. Above all, it no longer told my story: since then, I've moved from web development to engineering school and cybersecurity.

So I started over.

## Two sources of inspiration

- **[Brian Ruiz](https://www.b-r.io/)** for restraint: a pill-shaped navigation, plenty of white space, slightly tilted photos and simple cards on the side.
- **[Erik Cupsa](https://erikcupsa.ai/)** for character: a full-screen intro with a big name, and ASCII art.

The result keeps the restraint of the first and borrows a few touches from the second: the animated ASCII intro, and the ASCII portrait at the bottom of every page.

## Still Astro, without React

I did consider another framework. For a portfolio with a Markdown blog, [Astro](https://astro.build/) is still the best fit in my view: pages are built ahead of time and ship no JavaScript by default. Hugo builds faster and Eleventy is more minimal, but neither would have made my life easier here.

React, on the other hand, is gone. It only powered a few components that didn't need it. What's left are small scripts, loaded only where they're used: the theme switch, the intro animation and the interactive cards.

The current stack:

- **Astro 7** and **MDX** for pages and posts;
- **Tailwind CSS 4** for styling;
- **Inter** as the only typeface;
- **Vercel** for hosting.

## Details I'm fond of

**The intro.** A field of ASCII characters drawn in a `<canvas>`, slowly rippling and lighting up around the cursor. The animation pauses when it scrolls out of view, and disappears if your system asks for reduced motion.

**The logo.** An "mb." set in Inter Black, converted to vector paths so it doesn't depend on any font. The dot uses the site's accent color. It's also the favicon.

**The cards.** Photos and projects sit on slightly tilted cards. On hover they straighten, lift and lean towards the cursor; they press in as soon as you click. To make this feel natural, I followed the principles of Apple's *Designing Fluid Interfaces* talk (WWDC 2018): every movement is a small spring tuned by a damping ratio and a response time, and it always starts from the position on screen. You can interrupt an animation at any moment without a jolt.

**The timeline.** On the [About](/en/about) page, my path reads along a vertical axis, with cards alternating on either side.

## A site in two languages

The site now exists in French and English. French stays at the root (`/about`), English lives under `/en/` (`/en/about`). The FR/EN button in the navigation takes you to the same page in the other language, and each page declares its translation to search engines with `hreflang` tags.

## Dependencies that stay up to date

A static site doesn't break on its own, but its dependencies age. I've connected [Renovate](https://docs.renovatebot.com/) to the repository: once a week, it opens pull requests with the available updates, grouped so I don't drown in them. Vercel builds a preview of each one, and all I have to do is check it before merging.

## What's next

Now I need to write. This blog should host write-ups on my engineering-school projects, in cybersecurity and data science. See you soon.
