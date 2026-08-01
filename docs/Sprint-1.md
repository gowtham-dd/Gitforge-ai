# Sprint 1 Backlog & Specification — Foundation

**Sprint Goal:** Deployed GitForge-AI platform connected to personal GitHub with interactive Repository, Issue, and Pull Request portal.

---

## Sprint 1 Epics & User Stories

### Epic 1 — Infrastructure & Environment Setup
* **TASK-101:** Initialize `GitForge-AI` repo structure (`backend/`, `frontend/`, `deployment/`, `skills/`, `docs/`).
* **TASK-102:** Configure package dependencies, Fastify server setup, and environment management (`.env.example`).
* **TASK-103:** Setup PostgreSQL connection for session storage and user state.

### Epic 2 — Deployment Configuration
* **TASK-104:** Create Dockerfile for backend containerization.
* **TASK-105:** Create deployment configuration (`render.yaml` / `fly.toml`).
* **TASK-106:** Implement health check endpoint (`/health`).

### Epic 3 — GitHub OAuth & Authentication
* **TASK-107:** Setup GitHub OAuth 2.0 application credentials.
* **TASK-108:** Implement `/api/v1/auth/github` login & callback flow.
* **TASK-109:** Issue secure JWT session tokens and implement session middleware.

### Epic 4 — GitHub API Integration
* **TASK-110:** Implement `/api/v1/repos` endpoint to list user repositories.
* **TASK-111:** Implement `/api/v1/repos/:owner/:repo/issues` endpoint to fetch open issues.
* **TASK-112:** Implement `/api/v1/repos/:owner/:repo/pulls` endpoint to fetch pull requests.

### Epic 5 — Dashboard UI
* **TASK-113:** Build responsive Web Dashboard UI showing:
  * Connection Status (GitHub Authenticated badge).
  * Repositories List.
  * Issue Viewer.
  * Pull Request Tracker.
* **TASK-114:** Connect UI components to REST API backend.

---

## Definition of Done (DoD)

1. Dashboard is accessible via web browser.
2. User can authenticate via GitHub OAuth.
3. System displays connected repositories.
4. User can inspect open issues and pull requests for selected repositories.
5. All code passes linting, typechecking, and unit tests.
