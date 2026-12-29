---
title: OS et virtualisation
description: Programmes en C sur les processus, les inodes et la mémoire partagée sous Linux, réalisés pour le projet final du cours d'OS et de virtualisation du S5 à l'ENSIBS.
status: live
technologies: ["C", "Linux"]
githubUrl: "https://github.com/Melvyn-Bariou/os-et-virtualisation-ensibs"
order: 2
featured: true
---

## À propos du projet

Ces programmes ont été écrits pour le projet final du cours d'**OS et virtualisation** du S5 à l'ENSIBS. Ils explorent trois mécanismes de Linux : les processus, le système de fichiers et la communication entre processus.

### 1. Zombies et signaux

`generation-zombies.c` crée des processus zombies en boucle. `kill-zombies-signal-autre.c` les moissonne à la réception de `SIGUSR1` : le signal vise le processus parent, pas les zombies.

### 2. Inodes et blocs

`programme-gestion-inode.c` compare deux cas : un gros fichier JPEG (données contre espace disque occupé) et de nombreux petits fichiers (consommation d'inodes). L'écart entre théorie et réalité du second cas vient de la table des inodes, allouée au formatage et absente de `st_blocks`.

### 3. Mémoire partagée (IPC)

`corruption-cible` affiche un segment de mémoire partagée en boucle, et `corruption-attaquant` le déborde avec `strcpy`. La cible montre la corruption en temps réel, tandis que le système reste stable.

### Stack technologique

- **Langage** : C (compilé avec `clang` ou `gcc`)
- **Système** : Linux (signaux, inodes, mémoire partagée System V)
