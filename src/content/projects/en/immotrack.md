---
title: immotrack
description: Real-estate tracker (price, floor area, city, status, price per m²) with a FastAPI API and a PostgreSQL database containerised with Podman.
status: wip
technologies: ["Python", "FastAPI", "SQLAlchemy", "Pydantic", "PostgreSQL", "Podman", "pytest"]
githubUrl: "https://github.com/Melvyn-Bariou/immotrack"
order: 1
featured: true
---

## About the project

**immotrack** is a small project to keep track of properties: price, floor area, city, status and price per m².

### Tech stack

- **Backend**: FastAPI, SQLAlchemy 2.0, Pydantic v2
- **Database**: PostgreSQL 16
- **Containers**: Podman (pods)
- **Testing and quality**: pytest, Ruff

## Progress

- [x] Podman + PostgreSQL
- [x] FastAPI backend + tests
- [ ] Containerise the backend (`Containerfile`)
- [ ] Vue 3 frontend + Vitest tests
- [ ] Orchestration (compose / Kubernetes YAML)
- [ ] CI/CD with GitHub Actions
