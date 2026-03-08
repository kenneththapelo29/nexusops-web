# NexusOps

> AI-Powered Revenue Operations Platform for agency owners managing multiple clients.



![NexusOps Landing Page](public/preview.png)



## Overview

NexusOps connects GoHighLevel CRM with AI-powered lead scoring and n8n automation — so your agency converts more, follows up faster, and never drops a lead.

## Live Demo

- **Frontend**: https://nexusops-web.vercel.app
- **API Docs**: http://your-vps/docs

## Tech Stack

### Frontend
- Next.js 15 (App Router)
- TypeScript 5 strict
- Tailwind CSS v4
- Stack Auth (authentication)
- Framer Motion
- Recharts

### Backend
- FastAPI (Python)
- SQLAlchemy + asyncpg
- Pydantic v2
- OpenAI GPT-4o-mini

### Infrastructure
- Neon (serverless Postgres)
- n8n (self-hosted automation)
- GoHighLevel API v2
- Docker Compose
- Vercel (frontend hosting)
- Ubuntu 24 VPS

## Architecture
┌─────────────────┐     ┌──────────────┐     ┌─────────────┐
│   GoHighLevel   │────▶│  FastAPI     │────▶│   Neon DB   │
│   (CRM/Webhook) │     │  (AI Scoring)│     │  (Postgres) │
└─────────────────┘     └──────┬───────┘     └─────────────┘
│
▼
┌──────────────┐
│     n8n      │
│ (Automation) │
└──────────────┘
│
▼
┌──────────────┐
│  Next.js 15  │
│  (Dashboard) │
└──────────────┘
## Features

- **Instant Lead Scoring** — GPT-4o scores every inbound lead in under 2 seconds
- **GoHighLevel Native** — Bi-directional sync with GHL contacts and pipelines
- **n8n Automation Engine** — Pre-built workflows for follow-up sequences
- **Revenue Intelligence** — Pipeline health and conversion rate dashboard
- **Self-Hosted & Private** — Your client data never leaves your infrastructure
- **Zero-Touch Operations** — Automated triage, assignment, and follow-up

## How It Works

1. **Connect GoHighLevel** — Point your GHL webhook at NexusOps
2. **AI Scores & Routes** — GPT-4o analyses each lead and assigns a score (0-100)
3. **n8n Executes Workflows** — Automated sequences fire based on score tier
4. **Monitor & Optimise** — Dashboard shows pipeline health across all accounts

## Getting Started

### Prerequisites
- Node.js 22+
- Python 3.12+
- Docker & Docker Compose
- Neon account
- Stack Auth account
- GoHighLevel account
- OpenAI API key

### Frontend Setup (Vercel)

1. Fork this repository
2. Import to Vercel
3. Add environment variables:

```env
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_STACK_PROJECT_ID=your_stack_project_id
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=your_publishable_key
STACK_SECRET_SERVER_KEY=your_secret_key
Deploy
Backend Setup (VPS)
# Clone the full infrastructure repo (private)
git clone https://github.com/youruser/NexusOps-.git
cd NexusOps-

# Configure environment
cp infra/.env.example infra/.env
nano infra/.env

# Start services
docker compose -f docker-compose.yml up -d
Database Setup
Run the migration in your Neon SQL editor:
-- See migrations/001_initial.sql
API Endpoints
Method
Endpoint
Description
GET
/health
Health check
GET
/leads
List all leads sorted by AI score
GET
/leads/{id}
Get lead by ID
PATCH
/leads/{id}
Update lead
POST
/webhooks/ghl
GoHighLevel webhook receiver
GET
/workflows
List n8n workflows
POST
/workflows/{id}/trigger
Trigger workflow
GET
/reports/pipeline
Pipeline stage breakdown
GET
/reports/kpis
KPI metrics
n8n Workflows
Workflow
Trigger
Description
Lead Router
GHL webhook
Score and route inbound leads
Hot Lead Follow-up
Score ≥ 80
Immediate SMS + task assignment
Warm Lead Nurture
Score 40-79
Email sequence over 7 days
Cold Lead Re-engage
Score < 40
30-day re-engagement campaign
Health Monitor
Cron (5min)
Alert Slack if workflows fail
Webhook Security
All GHL webhooks are verified using HMAC-SHA256 signatures. The webhook endpoint returns 202 Accepted immediately before processing to prevent GHL retry storms.
Environment Variables
Variable
Description
NEXT_PUBLIC_API_URL
FastAPI backend URL
NEXT_PUBLIC_STACK_PROJECT_ID
Stack Auth project ID
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY
Stack Auth public key
STACK_SECRET_SERVER_KEY
Stack Auth secret key
DATABASE_URL
Neon connection string
GHL_API_KEY
GoHighLevel API key
GHL_WEBHOOK_SECRET
GHL webhook HMAC secret
N8N_API_KEY
n8n API key
OPENAI_API_KEY
OpenAI API key
Contributing
Fork the repository
Create a feature branch (git checkout -b feature/amazing-feature)
Commit your changes (git commit -m 'Add amazing feature')
Push to the branch (git push origin feature/amazing-feature)
Open a Pull Request
License
MIT License — see LICENSE for details
Author
Built by @kenneththapelo29
