# Project Overview — CRM

## 1. Purpose & Vision

**CRM** is an internal business management platform engineered for a **service-based company**. Unlike disconnected point solutions where sales, delivery, support, and internal staffing operate in silos, CRM brings the entire client and operational lifecycle into a single unified system.

The platform is designed to serve as the operational backbone across sales teams, project managers, service delivery engineers, technical support staff, and leadership—providing shared visibility from initial lead acquisition through long-term service delivery and support.

---

## 2. Reference Platforms & Design Inspiration

CRM synthesizes proven UX patterns and operational capabilities from five industry-leading platforms:

| Reference Platform | Primary Areas of Inspiration |
| --- | --- |
| **Zoho CRM** | Comprehensive multi-module CRM suite, structured entity relationships, and internal operational breadth |
| **HubSpot CRM** | Clean unified record timelines (calls, emails, notes, deals, tickets) and intuitive onboarding/service workflows |
| **Salesforce** | Flexible data modeling, granular role-based permissions, auditability, and rule-based workflow automation |
| **monday CRM** | Visual work-management boards, project tracking, status pipelines, and team capacity visibility |
| **Pipedrive** | Activity-driven sales execution, frictionless pipeline stage progression, and deal focus |

---

## 3. Target Functional Scope

The platform will be built incrementally across clearly bounded domain modules:

### 3.1 Standard CRM Modules
- **Accounts / Clients**: Company profiles, hierarchies, industry metadata, billing/account ownership, and health status.
- **Contacts**: Stakeholders linked to accounts, communication preferences, and role tags.
- **Leads**: Inbound/outbound prospect capture, qualification status, source tracking, and conversion to Accounts/Contacts/Deals.
- **Activities & Timeline**: Unified logs for calls, meetings, emails, notes, and follow-up tasks.

### 3.2 Sales Management
- **Deals / Opportunities**: Configurable pipeline stages, deal value, probability, expected close dates, and win/loss attribution.
- **Proposals & Quotes**: Structured commercial tracking tied to service offerings and engagements.
- **Pipeline Analytics**: Stage conversion metrics, revenue forecasting, and sales activity reporting.

### 3.3 Project Management
- **Projects**: Hand-off from closed-won deals into structured client delivery projects.
- **Milestones & Tasks**: Hierarchical work breakdown, dependencies, due dates, and completion tracking.
- **Resource Allocation**: Assigning employees to projects and tracking workload across active engagements.

### 3.4 Employee Management
- **Employee Directory**: Internal profiles, titles, departments, skills, and reporting lines.
- **Access & Roles**: Organizational roles aligned with RBAC permissions across modules.
- **Capacity & Availability**: Visibility into employee utilization across sales, delivery, and support.

### 3.5 Service Delivery
- **Service Catalog & Engagement Templates**: Standardized repeatable service packages and onboarding checklists.
- **Deliverables & Approvals**: Client-facing deliverable tracking, review cycles, and sign-off records.
- **SLA & Recurring Operations**: Ongoing retainer tracking, service reviews, and delivery health monitoring.

### 3.6 Technical Support
- **Ticketing System**: Multi-channel issue intake linked to client accounts, projects, and contacts.
- **Triage & Escalation**: Severity/priority classification, assignment queues, and escalation workflows.
- **SLA & Knowledge Base**: Response/resolution targets and reusable internal troubleshooting articles.

### 3.7 Unified Internal & Public Web Search
- **Internal Search**: Fast cross-module lookup across accounts, contacts, deals, projects, employees, tickets, and docs.
- **Public Web Search**: Integrated external lookup using open/free mechanisms to research prospects, technologies, or support references from within the workspace.

### 3.8 Workflow Automation
- **Event & Condition Engine**: Trigger actions when records are created, updated, or cross threshold states (e.g., Deal Won -> Create Project; Ticket Overdue -> Notify Owner).
- **Task & Notification Automation**: Automated internal reminders, assignments, and audit trails.

### 3.9 Advanced AI Operational Intelligence *(Deferred Phase)*
- **Operational Insights**: Trend detection, risk flagging for projects/SLAs, and deal/ticket summarization.
- **Intelligent Assistance**: Context-aware drafting and search synthesis.
- *Constraint*: No AI models or AI-related packages will be installed until foundational core modules and explicit phase approval are reached.

---

## 4. Technology Stack & Constraints

- **Frontend**: React, TypeScript, Vite, Tailwind CSS
- **Backend**: Python 3.11, FastAPI, Pydantic
- **Database**: MongoDB Atlas (via PyMongo)
- **Architecture**: Modular Monolith
- **Version Control**: Git
- **Dependency Policy**: Strictly free and open-source dependencies; no paid APIs or commercial services.
- **Security Policy**: Strict separation of secrets via ignored environment files; least-privilege access, input validation, and secure coding standards throughout.

---

## 5. High-Level Roadmap

1. **Phase 0 (Current)**: Repository initialization, directory structure, `.gitignore`, and foundational documentation.
2. **Phase 1**: Backend & frontend toolchain scaffolding, environment configuration templates, health checks, and MongoDB Atlas connectivity layer.
3. **Phase 2**: Core platform infrastructure (authentication, RBAC, audit logging, base repository/service patterns, shared UI shell).
4. **Phase 3**: Standard CRM & Sales Management modules.
5. **Phase 4**: Employee Management, Project Management & Service Delivery modules.
6. **Phase 5**: Technical Support & Unified Search modules.
7. **Phase 6**: Workflow Automation engine.
8. **Phase 7**: Advanced AI Operational Intelligence (only when explicitly authorized).

