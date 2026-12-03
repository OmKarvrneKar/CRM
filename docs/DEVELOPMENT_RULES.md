# Development Rules — CRM

These rules govern all engineering work on the **CRM** repository. Every contributor and automated coding assistant must follow them strictly.

---

## 1. Core Architectural & Scope Rules

1. **Modular Monolith Discipline**
   - Keep all business domains inside cleanly separated modules under `backend/app/modules/` and `frontend/src/modules/`.
   - Never bypass a module's service layer to read or mutate another module's MongoDB collections directly.
   - Keep business logic out of FastAPI route handlers and React UI components.

2. **Incremental, Phase-Gated Delivery**
   - Implement only the scope authorized for the current phase.
   - Do not pre-install AI models, LLM SDKs, or AI packages until the AI Operational Intelligence phase is explicitly started.
   - Do not implement speculative business modules ahead of schedule.

3. **Respect Existing Files**
   - Never overwrite existing files without explicit approval.
   - Preserve unrelated documentation, comments, and configurations when making targeted edits.

---

## 2. Dependency & Licensing Policy

- **Free & Open-Source Only**: Use only free, open-source libraries and tools (MIT, Apache-2.0, BSD, ISC, PSF, etc.).
- **No Paid APIs or Services**: Do not integrate paid third-party SaaS APIs, commercial UI kits, or proprietary SDKs.
- **Minimal Dependency Footprint**: Justify every new dependency added to `pyproject.toml` or `package.json`; prefer standard library and existing stack capabilities first.

---

## 3. Security & Credential Hygiene

1. **Zero Secrets in Version Control**
   - Never commit `.env`, `*.env`, credential files, API keys, tokens, certificates, or connection strings.
   - Never log, print, or expose database credentials in code, error messages, tests, or documentation.
   - Always maintain `.env.example` files containing variable names and non-sensitive placeholder descriptions only.

2. **Input Validation & Injection Prevention**
   - Validate all external inputs with Pydantic schemas on the backend and TypeScript types + runtime validation where needed on the frontend.
   - Sanitize and parameterize all PyMongo queries; never allow user-supplied keys starting with `$` into query filters or update documents (prevent NoSQL operator injection).
   - Escape user input before constructing regex queries.

3. **Authentication, Authorization & Data Exposure**
   - Enforce authentication and role-based access control (RBAC) on every protected endpoint by default.
   - Return explicit response DTOs—never dump raw database documents containing internal fields or hashed secrets directly to clients.
   - Configure strict CORS origins rather than wildcard `*` with credentials.

---

## 4. Coding Standards

### 4.1 Backend (Python 3.11 + FastAPI + Pydantic + PyMongo)
- Use full Python 3.11 type annotations on all functions, methods, and class attributes.
- Use Pydantic v2 models for configuration, request validation, and response serialization.
- Follow `ruff` formatting and linting rules (PEP 8, sorted imports, clean docstrings).
- Keep functions small, single-purpose, and shallowly nested; use early returns and shared helpers instead of duplicated logic.
- Raise structured domain/HTTP exceptions handled by centralized FastAPI exception handlers.
- Write unit and integration tests using `pytest` for services, schemas, and API routes.

### 4.2 Frontend (React + TypeScript + Vite + Tailwind CSS)
- Enable TypeScript `strict` mode; avoid `any` unless strictly justified and documented.
- Use functional components, custom hooks for reusable stateful logic, and clear prop interfaces.
- Style exclusively with Tailwind CSS utility classes and centralized design tokens; avoid ad-hoc inline styles or competing CSS frameworks.
- Centralize API calls in typed client modules with consistent error handling.
- Keep components focused and accessible (semantic HTML, keyboard navigation, ARIA labels where appropriate).

---

## 5. Git & Version Control Workflow

- **Excluded Files**: Never force-add ignored files (`git add -f`) for `.env`, `node_modules/`, `venv/`, build outputs, caches, or logs.
- **Branching**: Work on focused feature/phase branches (e.g., `chore/initial-structure`, `feat/core-auth`, `feat/crm-accounts`) rather than committing untested work directly to `main`.
- **Commit Messages**: Use clear Conventional Commits format:
  - `chore:` repository, tooling, or configuration changes
  - `docs:` documentation updates
  - `feat:` new module or feature capability
  - `fix:` bug fixes
  - `refactor:` internal restructuring without behavior change
  - `test:` test additions or improvements
- **Verification Before Commit**: Run linters, type checks, and relevant tests before committing code changes.

---

## 6. Documentation Maintenance

- Update `docs/DEVELOPMENT_PROGRESS.md` at the completion of each task or phase.
- Update `docs/ARCHITECTURE.md` whenever module boundaries, database conventions, or core patterns change.
- Keep `README.md` accurate regarding setup steps, directory layout, and project status.

