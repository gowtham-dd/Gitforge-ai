# System Architecture Document — GitForge-AI

**Document Status:** Approved Baseline (Project Foundation Phase)  
**Version:** 1.0.0  

---

## 1. High-Level Architecture Overview

GitForge-AI follows a decoupled **Product & Core Agent Engine Architecture**:

```
 ┌─────────────────────────────────────────────────────────────────┐
 │                        GitForge-AI                              │
 │                   (Product Platform Repo)                       │
 │                                                                 │
 │   ┌───────────────────────┐        ┌────────────────────────┐   │
 │   │     Frontend UI       │        │   Fastify REST/WS API  │   │
 │   │  (Web Dashboard)      │ ◄────► │  (Auth, Webhooks, Repo)│   │
 │   └───────────────────────┘        └───────────┬────────────┘   │
 └────────────────────────────────────────────────┼────────────────┘
                                                  │
                             REST / WebSocket API │
                                                  ▼
 ┌─────────────────────────────────────────────────────────────────┐
 │                          QM Engine                              │
 │                    (Agent Execution Core)                       │
 │                                                                 │
 │   ┌───────────────────────┐        ┌────────────────────────┐   │
 │   │    Agent Runner       │        │    Tool & Sandbox      │   │
 │   │ (Multi-LLM & Skills)  │ ◄────► │ (Git CLI, Shell, Edit) │   │
 │   └───────────────────────┘        └────────────────────────┘   │
 └─────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
 ┌─────────────────────────────────────────────────────────────────┐
 │                   PostgreSQL Store                              │
 │                                                                 │
 │   ┌───────────────────────┐        ┌────────────────────────┐   │
 │   │  Sessions & State     │        │ pgvector Code Memory   │   │
 │   └───────────────────────┘        └────────────────────────┘   │
 └─────────────────────────────────────────────────────────────────┘
```

---

## 2. Component Design & Roles

### 2.1 Frontend Dashboard (`frontend/`)
* Built with modern HTML/JS/CSS design system.
* Displays connected repositories, open GitHub issues, pull request tracking, vector search Q&A interface, and real-time execution logs.

### 2.2 Product Backend (`backend/`)
* **Framework:** Node.js 24+ with Fastify & TypeScript.
* **GitHub Integration:** Octokit SDK for GitHub OAuth 2.0 and GitHub App webhook dispatching.
* **Vector Indexer:** Text chunking and embedding generation stored in PostgreSQL via `pgvector`.
* **State Management:** Session tokens, user accounts, target repo metadata.

### 2.3 Core Agent Engine (`qm`)
* Headless agent runtime handling prompt synthesis, tool calling (git CLI, filesystem edit, test execution), multi-model support, and durable execution queues.

### 2.4 Persistence Layer (`PostgreSQL`)
* **User & App Auth:** `users`, `sessions`, `installations`, `repositories`.
* **Durable Queue:** `pg-boss` job queue for async background agent executions.
* **Vector Index:** `code_chunks` table equipped with HNSW vector index (`pgvector`) for cosine similarity semantic searches.

---

## 3. Data Flow & Security Model

1. **User Authentication:** User logs in via GitHub OAuth -> GitForge-AI issues signed JWT session cookie.
2. **GitHub App Events:** Webhooks (issue open, PR update) received at `/api/v1/webhooks/github` and verified via SHA-256 HMAC signature.
3. **Agent Task Dispatch:** Backend dispatches structured run payload to `qm` REST endpoint `/api/v1/runs`.
4. **Execution Log Streaming:** `qm` streams progress logs via WebSocket back to GitForge-AI dashboard.
