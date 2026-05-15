<!-- CI/CD Role: Documentation guide providing local cluster setup commands, env configurations, and pipeline workflow blueprints. -->

# 🚀 Task Manager — CI/CD Learning Environment

A straightforward **Task Manager CRUD application** designed as a practice sandbox for writing custom **GitHub Actions workflows**, testing multi-stage **Docker containers**, and navigating **pnpm workspaces**.

---

## 🗺️ CI/CD Target Pipeline Diagram

```text
[ Git Push / PR Trigger to Main ]
               │
      ┌────────┴────────┐
      ▼                 ▼
[ ci.yml Pipeline ] [ cd.yml Pipeline ]
      │                 │
      ▼                 ▼
 (1) lint          (1) build-and-push (GHCR)
      │                 │
      ▼                 ▼
 (2) test-backend  (2) deploy Target Nodes (SSH)
      │
      ▼
 (3) test-frontend
      │
      ▼
 (4) build (Dry-run Container assets)
```

> **Note**: Complete pre-configured reference templates are available as block comments inside `.github/workflows/ci.yml` and `cd.yml` whenever you wish to cross-reference your custom pipeline code.

---

## 💻 Local Setup

### Option 1: Full Docker Simulation (Recommended)
Launch the entire stack (MongoDB, Express API, Nginx React UI) in unified containers:

```bash
docker-compose up --build -d
```
* **Frontend UI**: `http://localhost:3000`
* **Backend API**: `http://localhost:5000`

### Option 2: Native Hot-Reload Monorepo
Run standard dev processes natively across packages:

```bash
pnpm install
pnpm run dev
```

---

## 🔐 Environment Variables Reference

| Variable Name | Context | Default Value | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | Backend | `5000` | Local API server runtime port. |
| `MONGO_URI` | Backend | `mongodb://localhost:27017/taskmanager` | Pointer string to MongoDB instances. |
| `VITE_API_URL` | Frontend | `http://localhost:5000/tasks` | Backend REST API endpoint path. |
| `GITHUB_TOKEN` | Actions | Implicit standard secret | Authorizes pushing container artifacts to GHCR. |
| `SSH_PRIVATE_KEY`| Deploy | *Secret required for SSH* | Private access credential for production server deploy. |
