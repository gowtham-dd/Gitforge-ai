# GitForge-AI

> Autonomous AI Software Engineering Platform built on `qm`.

## Overview

**GitForge-AI** is an AI-powered autonomous software engineering platform designed to connect directly with your GitHub account, build deep semantic repository intelligence, solve issues automatically, and run autonomous engineering workflows.

---

## Startup Master Roadmap

* **Sprint 1 (Foundation)**: GitHub OAuth & App Connection, Repository Portal, Issue & PR reader.
* **Sprint 2 (Repository Intelligence)**: `pgvector` code indexer, Semantic Architecture Q&A.
* **Sprint 3 (Engineering Agent)**: Autonomous Issue Solver (Analyze -> Fix -> Test -> Commit -> PR).
* **Sprint 4 (Background Autonomy)**: Autonomous daily summaries, PR reviews, background runner & Slack integration.

---

## Project Structure

```
Gitforge-ai/
├── docs/               # PRD, Architecture Specs, Roadmap, Sprint Backlogs & API Docs
│   ├── PRD.md
│   ├── Architecture.md
│   ├── Roadmap.md
│   ├── Sprint-1.md
│   └── API.md
├── backend/            # Fastify REST/WS API server & GitHub App integration
├── frontend/           # Product Web Dashboard
├── deployment/         # Docker, Render, and Fly.io deployment manifests
├── skills/             # Engineering Agent skills & tools
└── README.md           # Master Project Readme
```

---

## Documentation

* [Product Requirement Document (PRD)](docs/PRD.md)
* [System Architecture](docs/Architecture.md)
* [Sprint Roadmap](docs/Roadmap.md)
* [Sprint 1 Backlog & Specs](docs/Sprint-1.md)
* [API Specification](docs/API.md)
