---
title: StegaProjet
description: Application Python de stéganographie pour cacher des messages texte dans des images, réalisée en NSI au lycée.
status: live
technologies: ["Python", "Tkinter", "PIL"]
githubUrl: "https://github.com/Melvyn-Bariou/StegaProjet"
order: 8
---

## À propos du projet

**StegaProjet** est une application de stéganographie réalisée avec Alexis Gandemer dans le cadre de la spécialité NSI (année 2022-2023). Elle permet de cacher un message texte à l'intérieur d'une image, puis de l'en extraire.

### Fonctionnement

- **Module IHM** : interface Tkinter pour choisir une image, saisir le message et lancer la stéganographie
- **Module Image** : conversion de l'image en liste de valeurs RVB de ses pixels
- **Module Stegano** : l'algorithme, qui cache le message dans les pixels par manipulation de bits

### Stack technologique

- **Langage** : Python 3
- **Interface** : Tkinter
- **Images** : PIL
