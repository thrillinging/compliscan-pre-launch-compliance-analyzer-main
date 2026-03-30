# CompliScan

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/thrillinging/compliscan-pre-launch-compliance-analyzer)

A full-stack web application built with Cloudflare Workers, featuring a reactive React frontend and a Durable Objects-powered backend for real-time chat functionality, user management, and scalable data persistence.

## Features

- **Serverless Backend**: Cloudflare Workers with Hono routing and Global Durable Objects for multi-tenant entity storage (Users, ChatBoards).
- **Real-time Chat**: Persistent chat boards with message history, indexed listing, and atomic mutations.
- **Modern UI**: Shadcn/UI components, Tailwind CSS, dark mode, responsive design, and smooth animations.
- **Type-Safe**: Full TypeScript support across frontend, backend, and shared types.
- **Offline-First Data**: Seeded mock data for users, chats, and messages; cursor-based pagination.
- **Developer Experience**: Hot reload, TanStack Query for data fetching, error boundaries, and client error reporting.
- **Scalable Architecture**: Entity-based Durable Objects with indexing for efficient listing and deletions.

## Tech Stack

- **Backend**: Cloudflare Workers, Hono, Durable Objects, TypeScript
- **Frontend**: React 18, Vite, React Router, TanStack Query, Zod, Framer Motion
- **UI/UX**: Shadcn/UI, Tailwind CSS, Lucide Icons, Sonner (toasts)
- **Data**: Shared types, API client with error handling
- **Dev Tools**: Bun, Wrangler, ESLint, TypeScript 5

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (package manager)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (Cloudflare)
- Cloudflare account with Workers enabled

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Generate Worker types (if needed):
   ```bash
   bun run cf-typegen
   ```

### Development

- Start the dev server (frontend + worker proxy):
  ```bash
  bun dev
  ```
- Open [http://localhost:3000](http://localhost:3000)
- Backend API available at `/api/*` endpoints

### Build

```bash
bun run build
```

### Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

Or manually:

1. Login to Wrangler:
   ```bash
   wrangler login
   ```
2. Deploy:
   ```bash
   wrangler deploy
   ```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/thrillinging/compliscan-pre-launch-compliance-analyzer)

Your app will be live on `*.workers.dev` with automatic asset bundling and SPA routing.

## API Endpoints

All endpoints return `{ success: boolean; data?: T; error?: string }`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/users` | List users (?cursor, ?limit) |
| POST | `/api/users` | Create user `{ name: string }` |
| DELETE | `/api/users/:id` | Delete user |
| POST | `/api/users/deleteMany` | Delete multiple `{ ids: string[] }` |
| GET | `/api/chats` | List chats (?cursor, ?limit) |
| POST | `/api/chats` | Create chat `{ title: string }` |
| DELETE | `/api/chats/:id` | Delete chat |
| POST | `/api/chats/deleteMany` | Delete multiple `{ ids: string[] }` |
| GET | `/api/chats/:chatId/messages` | List messages |
| POST | `/api/chats/:chatId/messages` | Send message `{ userId: string; text: string }` |
| POST | `/api/client-errors` | Report client errors |

See `worker/user-routes.ts` for implementation details.

## Project Structure

```
├── src/              # React frontend
├── worker/           # Cloudflare Workers backend
├── shared/           # Shared types & mocks
├── tailwind.config.js # Styling
└── wrangler.jsonc    # Cloudflare config
```

## Customization

- **Add Routes**: Edit `worker/user-routes.ts`
- **Add Entities**: Extend `worker/entities.ts` using IndexedEntity
- **UI Components**: Use Shadcn/UI via `components.json`
- **API Client**: `src/lib/api-client.ts` for type-safe fetches

## Scripts

| Script | Description |
|--------|-------------|
| `bun dev` | Development server |
| `bun build` | Production build |
| `bun lint` | Lint code |
| `bun preview` | Preview production build |
| `bun deploy` | Deploy to Cloudflare |

## Contributing

1. Fork & clone
2. `bun install`
3. Create feature branch
4. `bun dev` for testing
5. Submit PR

## License

MIT - see [LICENSE](LICENSE) for details.