# API Specification — GitForge-AI

**Base URL:** `/api/v1`

---

## System Endpoints

### `GET /health`
Returns system status, database connection state, and version info.

**Response `200 OK`:**
```json
{
  "status": "ok",
  "version": "0.1.0",
  "timestamp": "2026-08-01T12:00:00Z",
  "database": "connected"
}
```

---

## Authentication Endpoints

### `GET /api/v1/auth/github`
Initiates GitHub OAuth 2.0 user authentication flow. Redirects to GitHub authorization page.

### `GET /api/v1/auth/github/callback`
GitHub OAuth callback handler. Exchanges temporary authorization code for user access token and returns session JWT.

### `GET /api/v1/auth/me`
Fetches currently authenticated user profile.

**Response `200 OK`:**
```json
{
  "id": "12345",
  "username": "gowtham-dd",
  "name": "Gowtham",
  "avatarUrl": "https://avatars.githubusercontent.com/u/12345"
}
```

---

## Repository & GitHub Portal Endpoints

### `GET /api/v1/repos`
Lists user accessible GitHub repositories.

**Response `200 OK`:**
```json
[
  {
    "id": 987654,
    "name": "Gitforge-ai",
    "fullName": "gowtham-dd/Gitforge-ai",
    "private": false,
    "htmlUrl": "https://github.com/gowtham-dd/Gitforge-ai",
    "defaultBranch": "main"
  }
]
```

### `GET /api/v1/repos/:owner/:repo/issues`
Fetches issues for a specific repository.

**Query Parameters:**
* `state` (`open` | `closed` | `all` - default: `open`)

**Response `200 OK`:**
```json
[
  {
    "number": 1,
    "title": "Fix authentication header state",
    "state": "open",
    "author": "gowtham-dd",
    "createdAt": "2026-08-01T10:00:00Z",
    "url": "https://github.com/gowtham-dd/Gitforge-ai/issues/1"
  }
]
```

### `GET /api/v1/repos/:owner/:repo/pulls`
Fetches pull requests for a specific repository.

**Response `200 OK`:**
```json
[
  {
    "number": 2,
    "title": "feat: setup project foundation docs",
    "state": "open",
    "author": "gitforge-bot",
    "createdAt": "2026-08-01T11:00:00Z",
    "url": "https://github.com/gowtham-dd/Gitforge-ai/pull/2"
  }
]
```
