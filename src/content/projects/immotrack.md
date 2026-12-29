---
title: immotrack
description: Suivi de biens immobiliers (prix, surface, ville, statut, prix au m²) avec une API FastAPI et une base PostgreSQL conteneurisée avec Podman.
status: wip
technologies: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "PostgreSQL", "Podman", "pytest"]
githubUrl: "https://github.com/Melvyn-Bariou/immotrack"
order: 1
featured: true
---

## À propos du projet

**immotrack** est un mini-projet pour suivre des biens immobiliers : prix, surface, ville, statut et prix au m².

### Stack technologique

- **Backend** : FastAPI, SQLAlchemy 2.0, Pydantic v2
- **Base de données** : PostgreSQL 16
- **Conteneurs** : Podman (pods)
- **Tests et qualité** : pytest, Ruff

## Avancement

- [x] Podman + PostgreSQL
- [x] Backend FastAPI + tests
- [ ] Conteneuriser le backend (`Containerfile`)
- [ ] Frontend Vue 3 + tests Vitest
- [ ] Orchestration (compose / Kubernetes YAML)
- [ ] CI/CD avec GitHub Actions
