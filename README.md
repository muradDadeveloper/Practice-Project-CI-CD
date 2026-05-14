<!-- CI/CD Role: Comprehensive documentation index mapping infrastructure components to workflow automation paths. -->

# 🚀 Production-Ready CRUD App & CI/CD Learning Environment

An end-to-end, modern **Task Manager** micro-application engineered specifically as a production-grade playground for mastering **GitHub Actions**, **Docker multi-stage containerization**, and **pnpm Monorepo Workspaces**.

---

## 🏗️ Architectural Stack

* **Frontend**: React 18 + Vite + Tailwind CSS v3 + React Query (Served statically via an ultra-fast Nginx container load balancer).
* **Backend**: Node.js v20 + Express REST API (Fully validated routes via `express-validator` and custom centralized error handling).
* **Database**: MongoDB + Mongoose ODM (Atlas-compatible, using in-memory mock adapters for frictionless GitHub Actions integration testing).
* **Orchestration**: Unified `pnpm` workspace bindings running across distributed multi-stage Docker builds.

---

## 🗺️ CI/CD Pipeline Architecture Diagram

```
                 [ Git Push / PR Trigger to Main ]
                                │
          ┌─────────────────────┴─────────────────────┐
          ▼                                           ▼
[ Pull Request Pipeline: ci.yml ]           [ Deployment Pipeline: cd.yml ]
          │                                           │
          ▼                                           ▼
  (1) lint Codebase                           (1) build-and-push Images
    (pnpm recursive ESLint)                     (Publish multi-stage to GHCR)
          │                                           │
          ▼                                           ▼
  (2) test-backend                              🔒 GitHub Token Auth
    (Jest Supertest >=80% cov)                        │
          │                                           ▼
          ▼                                   (2) deploy Target Nodes
  (3) test-frontend                             (Secure SSH key handshake)
    (Vitest Component UI checks)                      │
          │                                           ▼
          ▼                                   [ Pull Manifests & Restart ]
  (4) build Validation                          (Zero-downtime cluster up)
    (Dry-run multi-stage builds)
```

---

## ⚙️ Local Setup Instructions

### Prerequisites
* **Docker** & **Docker Compose** installed locally.
* **Node.js** (v20+) and **pnpm** (v9+) package manager.

### Method 1: Containerized Production Simulation (Recommended)
Boot up the complete cluster (MongoDB, Express API backend, Nginx frontend) via Docker Compose:

```bash
# Clone the repository
git clone <repository-url>
cd Practice-Project-CI-CD

# Provision and wire all connected services
docker-compose up --build -d

# Check live runtime status logs
docker-compose logs -f
```
* **Frontend SPA Access**: `http://localhost:3000`
* **Backend API Gateway**: `http://localhost:5000`
* **MongoDB Cluster Port**: `localhost:27017`

### Method 2: Native Hot-Reload Monorepo Development
Run the stack concurrently using native file monitoring and local database routing:

```bash
# Install monorepo packages
pnpm install

# Start both services parallelly in watch mode
pnpm run dev
```

---

## 🔐 Environment Variables Reference Table

The system leverages robust runtime parameter declarations. For GitHub Actions deployment pipelines, configure the following **Repository Environment Secrets**:

| Variable Name | Environment Type | Default Fallback Value | Description / CI/CD Automation Role |
| :--- | :--- | :--- | :--- |
| `PORT` | Backend API | `5000` | Port bound by the local Node.js HTTP listener service. |
| `MONGO_URI` | Backend / Secret | `mongodb://localhost:27017/taskmanager` | Connection pointer string to persistent MongoDB storage nodes. |
| `VITE_API_URL` | Frontend client | `http://localhost:5000/tasks` | Absolute URI mapping the client state layer to backend ingress targets. |
| `GITHUB_TOKEN` | Actions Implicit | Automatic context credential | Secure token allowing push capabilities directly onto GitHub Packages registry (`ghcr.io`). |
| `SSH_PRIVATE_KEY` | Deploy Secret | *Required for SSH deploy* | RSA private key credentials matching target production cluster nodes. |
| `SERVER_HOST` | Deploy Secret | *Required for SSH deploy* | Remote host IP or domain for SSH executor runtime handshakes. |
| `SERVER_USER` | Deploy Secret | *Required for SSH deploy* | Remote Linux username with appropriate Docker daemon execution privileges. |

---

## 🧪 Testing & Verification Protocol

Run targeted unit and integration suites directly across workspace packages:

```bash
# Run entire monorepo testing matrices
pnpm test

# Execute localized backend integration logic tests with coverage artifacts
pnpm --filter backend run test

# Trigger interactive frontend client component testing interface
pnpm --filter frontend run test
```

> **Coverage Standard Note**: The backend integration testing suites are designed to consistently meet or exceed the **≥80% coverage threshold** enforced during pre-merge pull-request workflow validation steps.
