# Sprint Master Roadmap — GitForge-AI

**Project Goal:** Build an incremental, production-grade autonomous software engineering platform.

---

## Sprint 1 — Foundation & GitHub Portal
* **Goal:** A deployed GitForge-AI platform connected to personal GitHub account.
* **Deliverables:**
  * GitForge-AI setup & foundation docs.
  * Local & Render/Fly deployment configuration.
  * GitHub OAuth & GitHub App integration.
  * Repository dashboard (List repos, read issues, read pull requests).
* **Definition of Done:**
  1. Open deployed GitForge-AI URL.
  2. Log in with GitHub.
  3. Connect GitHub account/App.
  4. View repositories, open issues, and pull requests on dashboard.

---

## Sprint 2 — Repository Intelligence (`pgvector`)
* **Goal:** Teach the AI your codebase structure and architecture.
* **Deliverables:**
  * Repository cloner & parser.
  * `pgvector` code embedding storage.
  * Architectural Q&A interface on dashboard.
* **Definition of Done:**
  * User can ask architectural questions (e.g. "Explain entry points and DB schemas") and receive precise context-backed answers.

---

## Sprint 3 — Autonomous Engineering Agent
* **Goal:** Fix a GitHub issue automatically.
* **Deliverables:**
  * Workflow: Issue -> Analyze -> Find files -> Generate fix -> Run tests -> Commit -> Open PR.
  * Verification suite executing unit tests inside agent loop before opening PR.
* **Definition of Done:**
  * Selecting an open issue triggers agent run that opens a clean, verified Pull Request on GitHub.

---

## Sprint 4 — Autonomy & Workflow Automation
* **Goal:** Autonomous background operation.
* **Deliverables:**
  * Automated morning digest of repo activity.
  * Automated PR code reviewer with inline comments.
  * Slack notification service.
* **Definition of Done:**
  * Platform operates autonomously in background, sending daily summaries and PR review notifications to Slack.
