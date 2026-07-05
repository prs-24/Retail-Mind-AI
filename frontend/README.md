# RetailMind AI — Enterprise AI Copilot for E-Commerce Operations

A production-grade frontend for an internal enterprise AI copilot used by operations, vendor management, and trust & safety teams to search company knowledge, monitor retrieval quality, and manage the underlying knowledge base.

This is a **frontend-only** project. All data is served from a typed mock service layer that mirrors the shape of the real API described below, so the UI can be reviewed and iterated on independently of any backend.

## Tech stack

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 3
- shadcn/ui-style components built on Radix UI primitives
- Lucide Icons
- React Router 7
- TanStack Query 5 (data fetching / caching)
- Recharts (analytics charts)
- Framer Motion (subtle transitions only — most motion is handled with CSS)

## Getting started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

To type-check and build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    ui/          shadcn/ui-style primitives (Button, Card, Dialog, Select, Toast, …)
    layout/      Sidebar, Navbar
    shared/      Domain components (ChatBubble, DocumentTable, StatCard, UploadZone, …)
  layouts/       MainLayout (sidebar + navbar shell)
  pages/         Dashboard, EnterpriseChat, KnowledgeBase, Analytics, Documents, Settings
  hooks/         TanStack Query hooks per domain
  services/      Typed API service layer (mock implementations, real endpoints documented inline)
  types/         Shared TypeScript types
  constants/     Navigation config and mock data
  utils/         cn() class helper, formatters
  routes/        React Router route table
```

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard — KPI cards, query volume chart, system health, recent activity, quick actions |
| `/chat` | Enterprise Chat — conversation history, grounded answers with citations, confidence & latency, regenerate/copy/feedback |
| `/knowledge-base` | Knowledge Base — drag-and-drop upload with progress, document status table with search/filter |
| `/analytics` | Analytics — query volume, document type distribution, embedding distribution, top sources, latency, accuracy trend |
| `/documents` | Documents — searchable grid/table library of all indexed documents |
| `/settings` | Settings — LLM & embedding model selection, chunk size, top K, temperature |

## Service layer

Every service in `src/services/` documents the real REST endpoint it is designed to call. Swap the mock implementation for a real `fetch`/`apiRequest` call once the backend is available — the hooks and components do not need to change since they only depend on the exported function signatures.

| Service | Real endpoint |
|---|---|
| `chatService` | `POST /api/chat` |
| `documentService` | `GET /api/documents`, `POST /api/upload` |
| `statsService` | `GET /api/stats` |
| `analyticsService` | `GET /api/analytics` |
| `settingsService` | `GET/PUT /api/settings` |

## Design system

- Palette: Primary `#2563EB`, Secondary `#0F172A`, Background `#F8FAFC`, Border `#E2E8F0`, Success `#16A34A`, Warning `#F59E0B`, Danger `#DC2626`
- 8-point spacing grid, medium border radius (8–10px), subtle single-layer shadows
- No dark mode, no gradients-as-decoration, no glassmorphism — built to read as internal enterprise software
