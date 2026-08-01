# Sprint 2 Backlog & Specification — Repository Intelligence

**Sprint Goal:** Teach GitForge-AI to index code repositories using `pgvector` vector memory and answer natural language architectural questions about code structure, entry points, database models, and frameworks.

---

## Sprint 2 Epics & User Stories

### Epic 1 — Code Repository Indexer & Chunker
* **TASK-201:** Implement repo cloner service (`backend/src/services/repo-cloner.ts`) using simple git commands to download targeted repositories into temporary workspace storage.
* **TASK-202:** Implement source code parser & file chunker (`backend/src/services/code-chunker.ts`) that splits TypeScript/JS/Python files into semantic chunks by functions, classes, and file sections.

### Epic 2 — Vector Memory & `pgvector` Storage
* **TASK-203:** Define `code_chunks` PostgreSQL schema with HNSW index for cosine distance vector search (`backend/src/db/vector-store.ts`).
* **TASK-204:** Integrate OpenAI / Gemini / fast embedding generator service to vectorize source code chunks.
* **TASK-205:** Implement vector search API endpoint `/api/v1/repos/:owner/:repo/search` returning top-K relevant code snippets for a natural language query.

### Epic 3 — Architecture Q&A Engine
* **TASK-206:** Implement Q&A synthesis service (`backend/src/services/architecture-qa.ts`) that queries `pgvector`, retrieves top-K code chunks, builds LLM prompt context, and returns structured architecture breakdowns (Framework, Database, Entry Points, APIs, Directory structure).
* **TASK-207:** Expose `/api/v1/repos/:owner/:repo/qa` API endpoint.

### Epic 4 — Q&A UI Dashboard
* **TASK-208:** Add "Repository Intelligence & Architecture Q&A" tab to `frontend/index.html`.
* **TASK-209:** Build interactive prompt interface with sample architectural questions (e.g. "Explain Goal Alignment / entry points / DB schemas / folder structure").
* **TASK-210:** Render markdown formatted Q&A responses with code snippet citations in UI.

---

## Definition of Done (DoD)

1. User can trigger indexing on a connected repository.
2. Codebase is chunked and stored in vector memory.
3. Asking an architectural question returns a clear, context-backed response covering framework, database models, entry points, and folder structure.
4. All code passes linting, typechecking, and build verification.
