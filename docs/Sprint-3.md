# Sprint 3 Backlog & Specification — Engineering Agent

**Sprint Goal:** Build the Autonomous Engineering Agent loop that receives a GitHub issue, analyzes requirements, locates relevant source files, generates code patches, executes tests, and automatically opens a clean Pull Request on GitHub.

---

## Sprint 3 Epics & User Stories

### Epic 1 — Issue Analyzer & Context Extractor
* **TASK-301:** Build Issue Analysis service (`backend/src/services/issue-analyzer.ts`) to fetch target GitHub issue title, body, and comments.
* **TASK-302:** Query `vector-store` to locate affected files and code chunks for the issue requirement.

### Epic 2 — Autonomous Code Solver & Verifier
* **TASK-303:** Implement Code Fix Generator service (`backend/src/services/code-solver.ts`) to synthesize proposed code edits.
* **TASK-304:** Implement Test Runner & Verification engine (`backend/src/services/test-runner.ts`) to run automated test suites before committing.

### Epic 3 — Automated Git Commit & Pull Request Service
* **TASK-305:** Implement GitHub PR service (`backend/src/services/pr-creator.ts`) using Octokit API to:
  * Create a remote git branch `fix/issue-<number>-<slug>`.
  * Commit the verified code fix.
  * Open a Pull Request on GitHub with detailed PR body & test results.

### Epic 4 — Agent Dispatch API & Interactive Dashboard UI
* **TASK-306:** Expose `/api/v1/repos/:owner/:repo/issues/:issueNumber/fix` API endpoint.
* **TASK-307:** Add interactive **⚡ Auto-Fix Issue** action button on the Issues dashboard view (`frontend/index.html` & `app.js`).
* **TASK-308:** Render real-time execution progress modal and open PR link in the UI.

---

## Definition of Done (DoD)

1. User can click **⚡ Auto-Fix Issue** on any open issue on the dashboard.
2. System analyzes the issue and affected files, generates a fix, and runs tests.
3. System automatically creates a feature branch and opens a Pull Request on GitHub.
4. All code passes linting, typechecking, and build verification.
