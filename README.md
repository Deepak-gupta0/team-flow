# TeamFlow

A calm, light-mode-first project and task management frontend (Jira clone) built with **Next.js App Router**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

> **Project status:** The frontend is fully interactive using local static mock data (`src/data/mock-data.ts`). All API integration points in `src/services/*` are structured and ready—with the real `fetch` calls commented out—so it can be connected directly to a Spring Boot backend (documented in [`BACKEND_API_AND_DB_SPEC.md`](./BACKEND_API_AND_DB_SPEC.md)).

---

## Features & Screens

* **Home Dashboard (`/`)** — Greeting bar, task KPI cards (Open, Due this week, Completed, Overdue), quick-complete "My tasks due soon" list, recent activity feed, and recent project progress cards.
* **Projects Directory & Creation (`/projects`, `/projects/new`)** — Searchable and health-filterable project grid (`On Track`, `At Risk`, `Off Track`), project starring, a quick-create modal, and a full-page New Project Wizard with project key generation (`MAV2-101`), role selection, team lead/member invites, timeline dates, and visibility settings.
* **Project Workspace (`/projects/[projectId]`)** — URL-synced workspace tabs (`?tab=board|list|overview|timeline|calendar|members|settings`):
  * **Board:** Drag-and-drop Kanban columns (`To Do`, `In Progress`, `In Review`, `Done`), priority/status pills, subtask progress, and inline task creation.
  * **List:** Task table with multi-row selection, inline `+ Add task...`, and bulk actions (`Assign`, `Set status`, `Delete`).
  * **Overview, Timeline & Calendar:** Status breakdown, Gantt-style schedule bars, and a monthly due-date calendar grid.
  * **Members & Settings:** Searchable member directory, invite modal, role management, project archiving, and a guarded `DELETE` confirmation modal.
* **480px Task Detail Drawer (`?task=<taskId>`)** — Accessible from any screen via URL search params; supports editing status, assignee, priority, and description, toggling/adding subtasks, and posting comments.
* **My Tasks (`/my-tasks`)** — Personal task list grouped into collapsible `Today`, `This week`, `Later`, and `Completed` sections with priority/status tabs.
* **Inbox (`/inbox`)** — Filterable notifications (`All`, `Assigned`, `Comments`, `Status changes`), unread badge sync in the sidebar, and `Mark all read`.
* **Profile & Auth (`/profile`, `/login`, `/register`)** — Profile/timezone updates, password length validation, notification preference switches, and split-panel auth screens.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js `16.5.0` (App Router, Turbopack) |
| UI Library | React `19.3.1` |
| Language | TypeScript `^5` |
| Styling | Tailwind CSS `4.3.3` |
| Icons | `lucide-react` |
| Linting | ESLint (`eslint-config-next`) |

---

## Project Structure

The codebase separates **routing** (`app/`), **domain features** (`features/`), **shared UI** (`components/`), and **data/services** (`services/`, `context/`, `hooks/`):

```text
src/
├── app/                     # App Router pages & layouts (keep routes thin)
│   ├── (auth)/              # /login, /register (standalone layout, no sidebar)
│   ├── (dashboard)/         # /, /projects, /projects/[projectId], /my-tasks, /inbox, /profile
│   └── projects/new/        # Full-page project creation wizard
├── components/
│   ├── layout/              # AppShell, collapsible Sidebar, Topbar (⌘K search)
│   └── ui/                  # Reusable primitives (Avatar, Badges, Toast, Empty/403/Skeleton states)
├── features/                # Domain-scoped UI components (dashboard, projects, tasks, inbox, profile)
├── services/                # Server fetchers (*Server) & client mutations (*Client) with commented API calls
├── lib/                     # Central fetch wrapper (api-client.ts)
├── context/                 # TeamFlowProvider for optimistic client state sync
├── hooks/                   # URL searchParams hooks (useTaskDrawer)
├── data/                    # Static mock dataset (mock-data.ts)
└── types/                   # Shared TypeScript interfaces (teamflow.ts)
```

### Architectural Choices

* **Server Components for Initial Loads:** Pages under `src/app/(dashboard)/` fetch initial data via `*Server()` functions and pass it into client feature components.
* **URL State for Overlays & Tabs:** The active project tab (`?tab=board`) and open task drawer (`?task=task-142`) live in URL search params via `useTaskDrawer()`, avoiding deep prop drilling and preserving state on refresh.
* **Centralized Service Layer:** Components never call `fetch` directly. All HTTP calls go through `src/services/*` and `src/lib/api-client.ts`.

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint & production build**

   ```bash
   npm run lint
   npm run build
   ```

---

## Connecting a Backend (Spring Boot)

This repository is frontend-only by design and includes a full backend handoff spec for Spring Boot + JPA:

* Markdown spec: [`BACKEND_API_AND_DB_SPEC.md`](./BACKEND_API_AND_DB_SPEC.md)
* Printable PDF: [`BACKEND_API_AND_DB_SPEC.pdf`](./BACKEND_API_AND_DB_SPEC.pdf)

To wire it up to your backend:

1. Create `.env.local` in the project root:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
   ```
2. Uncomment the `apiClient` calls in `src/services/auth-service.ts`, `project-service.ts`, `task-service.ts`, and `notification-service.ts`.
3. Configure HTTP-only cookie forwarding and CORS (`allowCredentials = true`) on the Spring Boot server as described in the spec.
