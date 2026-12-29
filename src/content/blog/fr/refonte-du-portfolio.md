---
title: "J'ai refait mon portfolio"
description: "Un design plus sobre, un site bilingue, des cartes qui réagissent sous le curseur et des dépendances qui se mettent à jour toutes seules : les coulisses de la nouvelle version."
pubDate: "2026-12-29"
---

Mon ancien portfolio avait vieilli plus vite que prévu. Il mélangeait Astro et des composants React, affichait un formulaire de contact qui n'envoyait rien, un bouton FR/EN qui ne traduisait rien et un lien « Télécharger mon CV » qui pointait nulle part. Surtout, il ne racontait plus mon parcours : depuis, j'ai quitté le développement web pour l'école d'ingénieur et la cybersécurité.

J'ai donc tout repris.

## Deux sources d'inspiration

- **[Brian Ruiz](https://www.b-r.io/)** pour la sobriété : une navigation en pilule, beaucoup de blanc, des photos légèrement inclinées et des cartes simples sur le côté.
- **[Erik Cupsa](https://erikcupsa.ai/)** pour le caractère : une intro plein écran avec un grand nom, et de l'art ASCII.

Le résultat garde la retenue du premier et emprunte quelques touches au second : l'intro animée en caractères ASCII, et le portrait ASCII en bas de chaque page.

## Toujours Astro, sans React

Je me suis posé la question d'une autre techno. Pour un portfolio avec un blog en Markdown, [Astro](https://astro.build/) reste le meilleur choix à mes yeux : les pages sont générées à l'avance et n'envoient aucun JavaScript par défaut. Hugo compile plus vite et Eleventy est plus minimaliste, mais aucun des deux ne m'aurait simplifié la vie ici.

En revanche, React est parti. Il ne servait qu'à quelques composants qui n'en avaient pas besoin. Il ne reste que de petits scripts, chargés seulement là où ils servent : le changement de thème, l'animation de l'intro et les cartes interactives.

La stack actuelle :

- **Astro 7** et **MDX** pour les pages et les articles ;
- **Tailwind CSS 4** pour le style ;
- **Inter** comme unique police ;
- **Vercel** pour l'hébergement.

## Les détails que j'aime bien

**L'intro.** Un champ de caractères ASCII dessiné dans un `<canvas>`, qui ondule lentement et s'éclaire autour du curseur. L'animation se met en pause quand elle sort de l'écran, et disparaît si votre système demande de réduire les animations.

**Le logo.** Un « mb. » en Inter Black, converti en tracés vectoriels pour ne dépendre d'aucune police. Le point prend la couleur d'accent du site. C'est aussi le favicon.

**Les cartes.** Les photos et les projets sont présentés sur des cartes légèrement inclinées. Au survol, elles se redressent, se soulèvent et s'inclinent vers le curseur ; elles s'enfoncent dès qu'on appuie. Pour que ça paraisse naturel, j'ai suivi les principes de la conférence *Designing Fluid Interfaces* d'Apple (WWDC 2018) : chaque mouvement est un petit ressort réglé par un amortissement et une vitesse de réponse, qui repart toujours de la position affichée. On peut donc interrompre une animation à tout moment sans à-coup.

**La timeline.** Sur la page [À propos](/about), mon parcours se lit sur un axe vertical, avec des cartes qui alternent de part et d'autre.

## Un site en deux langues

Le site existe maintenant en français et en anglais. Le français reste à la racine (`/about`), l'anglais vit sous `/en/` (`/en/about`). Le bouton FR/EN de la navigation mène à la même page dans l'autre langue, et chaque page déclare sa traduction aux moteurs de recherche avec des balises `hreflang`.

## Des dépendances à jour sans y penser

Un site statique ne casse pas tout seul, mais ses dépendances vieillissent. J'ai branché [Renovate](https://docs.renovatebot.com/) sur le dépôt : une fois par semaine, il ouvre des pull requests avec les mises à jour disponibles, regroupées pour ne pas me noyer. Vercel construit un aperçu de chacune, et je n'ai plus qu'à vérifier avant de fusionner.

## Et ensuite

Il me reste à écrire. Ce blog devrait accueillir des retours sur mes projets d'école d'ingénieur, en cybersécurité et en sciences des données. À bientôt.
