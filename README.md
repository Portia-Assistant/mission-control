# Mission Control

AI Agent Command Center Dashboard — Built for OpenClaw

## Overview

Mission Control is a premium, real-time dashboard for monitoring and controlling your autonomous AI agent(s). Built with Next.js 15, Convex, and a glassmorphism design system inspired by JARVIS meets Bloomberg terminal.

## Design Philosophy

- **Dark mode only** — Immersive command center aesthetic
- **Glass effects** — Subtle backdrop-blur, white/[0.03] backgrounds
- **No visual noise** — Clean lines, ample whitespace, minimal gradients
- **Fluid typography** — Clamp-based responsive text sizing
- **Spring physics** — Natural-feeling animations with Framer Motion

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Database**: Convex (real-time backend)
- **Styling**: Tailwind CSS v4 + custom design system
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## Project Structure

```
mission-control/
├── src/
│   ├── app/
│   │   ├── (dashboard)/
│   │   │   ├── page.tsx              # Home dashboard
│   │   │   ├── dashboard-overview.tsx # Client-side overview
│   │   │   ├── ops/page.tsx          # Operations view
│   │   │   ├── agents/page.tsx       # Agents view
│   │   │   ├── chat/page.tsx         # Chat interface
│   │   │   ├── content/page.tsx       # Content pipeline
│   │   │   ├── comms/page.tsx        # Communications
│   │   │   ├── knowledge/page.tsx     # Knowledge base
│   │   │   └── code/page.tsx         # Code pipeline
│   │   ├── api/
│   │   │   ├── system-state/         # System health
│   │   │   ├── agents/               # Agent registry
│   │   │   ├── cron-health/          # Cron job status
│   │   │   ├── revenue/              # Revenue tracker
│   │   │   ├── content-pipeline/     # Content queue
│   │   │   ├── health/               # Dashboard health
│   │   │   └── ...                   # More APIs
│   │   ├── globals.css              # Design system
│   │   └── layout.tsx                # Root layout
│   ├── components/
│   │   ├── ui/                       # ShadCN-style components
│   │   ├── nav.tsx                   # Navbar & TabBar
│   │   └── dashboard-overview.tsx    # Dashboard cards
│   ├── lib/
│   │   └── utils.ts                  # Utility functions
│   └── convex/
│       └── schema.ts                 # Database schema
├── convex/
│   └── seed.ts                       # Database seed data
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## Features (Phase 1: Complete)

### Home Dashboard
- **System Health** — Service status with UP/DOWN indicators
- **Agent Status** — Active/idle agents with sub-agent counts
- **Cron Health** — Scheduled job status with error tracking
- **Revenue Tracker** — Current, burn, and net figures
- **Content Pipeline** — Kanban-style content counts
- **Quick Stats** — Tasks, pending, active sessions, uptime

### API Routes
All filesystem-based APIs that read from OpenClaw workspace:
- `/api/system-state` — Service health from `state/servers.json`
- `/api/agents` — Agent registry from `agents/`
- `/api/cron-health` — Cron status from `state/crons.json`
- `/api/revenue` — Revenue data from `state/revenue.json`
- `/api/content-pipeline` — Content queue from `content/queue.md`
- `/api/health` — Dashboard health check

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- OpenClaw workspace (optional for demo mode)

### Installation

```bash
cd ~/mission-control
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

## Environment Variables

```env
# OpenClaw workspace path (default: ~/.openclaw/workspace)
OPENCLAW_WORKSPACE=/path/to/workspace

# Convex (optional for demo mode)
CONVEX_URL=https://your-deployment.convex.cloud
```

## Design System

### Colors
- **Background**: `rgb(8, 8, 8)`
- **Primary**: `rgb(21, 112, 106)` (Forest Green)
- **Secondary**: `rgb(143, 62, 12)` (Clay)
- **Muted**: `rgb(201, 194, 173)` (Stone)

### Glass Card
```css
.rounded-xl
border border-white/[0.06]
bg-white/[0.03]
backdrop-blur-xl
```

### Animation Patterns
- Stagger: 50ms delay per item
- Page transitions: Spring physics
- Hover: Subtle scale/brightness shift

## Future Phases

| Phase | Features |
|-------|----------|
| 2 | Agents detail view, model inventory |
| 3 | Chat interface, voice input |
| 4 | Content editing, CRM |
| 5 | Knowledge search, ecosystem products |

## License

MIT — Built for autonomous AI agents everywhere.
