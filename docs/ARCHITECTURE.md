# Architecture — CRM

## 1. Architectural Style: Modular Monolith

CRM is structured as a **modular monolith**. This architecture delivers the operational simplicity of a single deployable backend and frontend while enforcing strict internal module boundaries so domains remain decoupled, testable, and easy to evolve.

### Why Modular Monolith?
- **Strong Domain Isolation**: Each business capability (CRM, Sales, Projects, Employees, Service Delivery, Support, Search, Automation) owns its models, schemas, services, repositories, and API routes.
- **Zero Distributed Overhead**: Avoids premature microservice complexity (network hops, distributed transactions, multi-repo orchestration) during rapid platform development.
- **Clean Extraction Path**: Should any domain (such as Workflow Automation or AI Operational Intelligence) require independent scaling later, well-defined internal interfaces allow extraction into a separate service with minimal refactoring.

---

## 2. System Context

```text
+-------------------------------------------------------------------+
|                        Client Browser                             |
|       React + TypeScript + Vite + Tailwind CSS (SPA)              |
+---------------------------------+---------------------------------+
                                  | HTTPS / JSON (REST API)
                                  v
+-------------------------------------------------------------------+
|                 Backend API (Modular Monolith)                    |
|                Python 3.11 + FastAPI + Pydantic                   |
|                                                                   |
|  +-------------+  +-------------+  +-------------+  +----------+  |
|  |  Core/Auth  |  |  CRM/Sales  |  |  Projects/  |  | Support/ |  |
|  |  RBAC/Audit |  |  Contacts   |  |  Delivery   |  | Search/  |  |
|  +------+------+  +------+------+  +------+------+  |Workflows |  |
|         |                |                |         +----+-----+  |
|         +----------------+----------------+--------------+        |
|                                  |                                |
|                        Internal Event / Service Bus               |
|                                  |                                |
|                       PyMongo Data Access Layer                   |
+----------------------------------+--------------------------------+
                                   | TLS (mongodb+srv://)
                                   v
+-------------------------------------------------------------------+
|                         MongoDB Atlas                             |
|              Document Collections & Search Indexes                |
+-------------------------------------------------------------------+
```

---

## 3. Repository & Planned Code Layout

Currently, only the top-level directories (`frontend/`, `backend/`, `docs/`, `scripts/`) exist. The target layout below defines where future code will live as subsequent phases are approved:

### 3.1 Root Directory
```text
CRM/
├── backend/                  # Python 3.11 + FastAPI modular monolith
├── docs/                     # Architecture, rules, overview, and progress docs
├── frontend/                 # React + TypeScript + Vite + Tailwind CSS app
├── scripts/                  # Dev tooling, lint/check helpers, seed scripts
├── .gitignore                # Comprehensive exclusion rules
└── README.md                 # Root repository documentation
```

### 3.2 Planned Backend Layout (`backend/`)
```text
backend/
├── app/
│   ├── main.py               # FastAPI app factory, middleware, router registration
│   ├── core/                 # Config (env loading), security, DB client, logging, exceptions
│   ├── shared/               # Base Pydantic models, pagination, audit helpers, event dispatcher
│   └── modules/              # Isolated domain modules
│       ├── auth/             # Authentication, sessions/JWT, RBAC policies
│       ├── crm/              # Accounts, Contacts, Leads, Activities
│       ├── sales/            # Deals, Pipelines, Quotes
│       ├── employees/        # Directory, Roles, Teams, Capacity
│       ├── projects/         # Projects, Milestones, Tasks
│       ├── delivery/         # Service Delivery, Deliverables, SLAs
│       ├── support/          # Tickets, Queues, Knowledge Base
│       ├── search/           # Unified internal & public web search
│       ├── automation/       # Workflow triggers, rules, action runners
│       └── intelligence/     # AI Operational Intelligence (deferred phase)
├── tests/                    # Unit and integration tests mirrored by module
├── pyproject.toml            # Dependencies & tooling config (ruff, pytest, mypy)
└── .env.example              # Safe variable template (no real secrets)
```

### 3.3 Planned Frontend Layout (`frontend/`)
```text
frontend/
├── src/
│   ├── app/                  # App shell, router, providers, global state
│   ├── components/           # Shared UI primitives (buttons, tables, modals, badges)
│   ├── layouts/              # Navigation sidebar, topbar, search bar, page frames
│   ├── lib/                  # API client, auth helpers, formatting, validation utils
│   ├── modules/              # Feature-aligned modules matching backend domains
│   │   ├── auth/
│   │   ├── crm/
│   │   ├── sales/
│   │   ├── employees/
│   │   ├── projects/
│   │   ├── delivery/
│   │   ├── support/
│   │   ├── search/
│   │   └── automation/
│   └── styles/               # Tailwind CSS entry and design tokens
├── tests/                    # Frontend unit and component tests
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 4. Layering & Module Boundaries

Each backend domain module will follow a strict four-layer internal structure:

1. **Router / API Layer (`router.py`)**: FastAPI route definitions, HTTP status codes, dependency injection (auth/RBAC), request/response serialization via Pydantic. Contains zero business logic or direct DB calls.
2. **Schema Layer (`schemas.py`)**: Pydantic v2 models for request payloads, response DTOs, query filters, and validation rules.
3. **Service Layer (`service.py`)**: Pure business rules, state transitions, permission checks, audit event emission, and cross-module coordination through public module service interfaces.
4. **Repository Layer (`repository.py`)**: PyMongo queries, index definitions, cursor pagination, and MongoDB document mapping. No other module may access another module's MongoDB collections directly.

### Cross-Module Communication Rules
- Module A **must not** import Module B's `repository.py` or query Module B's collections directly.
- Cross-module reads/writes go through the target module's exposed service interface or an internal in-process domain event dispatcher (e.g., `deal.won` handled by `projects` and `automation`).

---

## 5. Data Layer Design (MongoDB Atlas + PyMongo)

- **Connection Management**: Centralized PyMongo client initialized via FastAPI lifespan events, configured strictly from environment variables (never hardcoded).
- **Document Conventions**:
  - Primary keys use MongoDB `ObjectId` serialized cleanly at API boundaries (or UUIDv4/ULID strings where deterministic external IDs are preferred—to be finalized in Phase 1).
  - Standard audit metadata fields on core entities: `created_at`, `updated_at`, `created_by`, `updated_by`, `is_deleted` / `deleted_at` (soft delete where auditability is required).
- **Indexing Strategy**: Explicit index registration per module repository (e.g., unique email indexes, compound tenant/status/owner indexes, text/atlas search indexes).
- **Validation**: All inbound and outbound payloads validated via Pydantic before touching PyMongo.

---

## 6. Security Architecture

- **Secrets Management**: Credentials (including MongoDB Atlas connection strings, JWT signing keys, etc.) reside solely in local `.env` / `*.env` files excluded from Git.
- **Authentication & RBAC**: Centralized auth dependency and fine-grained role/permission guards applied at route and service levels.
- **Input & Query Safety**:
  - Strict Pydantic type validation and field length limits.
  - Safe PyMongo query construction (never pass unvalidated user dicts directly as MongoDB query operators such as `$where`, `$regex` without escaping, or raw filter objects).
- **Transport & Headers**: HTTPS in production, restrictive CORS configuration, and standard security headers.
- **Audit Logging**: Sensitive mutations (auth events, role changes, record deletions, workflow triggers) recorded in an immutable audit log collection.

---

## 7. Open-Source Stack Guarantees

All selected libraries and tools (React, TypeScript, Vite, Tailwind CSS, Python 3.11, FastAPI, Pydantic, PyMongo, Ruff/Pytest/ESLint) are free and open-source. MongoDB Atlas runs on its free/sandbox tier for development without paid add-ons or commercial third-party APIs.

