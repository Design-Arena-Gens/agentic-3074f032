# Agentic WhatsApp Automation

Production-ready WhatsApp Business automation agent built with Next.js. It combines deterministic routing with optional LLM assistance to handle intents, manage short-term memory, log interactions, and escalate complex conversations to human operators.

## Features

- Intent-aware replies for greetings, inquiries, complaints, and feedback with optional OpenAI fallbacks.
- Task handlers for order tracking, appointment scheduling, payment reminders, FAQs, and product knowledge.
- Support for text, image, document, and template messages following WhatsApp policies.
- Short-term conversation memory per contact with automatic pruning.
- Structured logging and escalation hooks for analytics and human handoff.
- REST endpoints to expose webhook, health, and template metadata.

## Getting Started

```bash
npm install
npm run dev
```

The webhook lives at `POST /api/webhook`. Configure your WhatsApp Business App callback URL to point here. Verify setup by visiting `GET /api/health`.

## Configuration

Set the following environment variables (see `.env.example`):

- `OPENAI_API_KEY` – optional, enables LLM-based intent detection via OpenAI Responses API.
- `WHATSAPP_VERIFY_TOKEN` – must match the token configured in Meta Business Manager.
- `SUPPORT_ESCALATION_WEBHOOK` – optional HTTP endpoint for human handoff notifications.
- `ANALYTICS_WEBHOOK` – optional for external analytics pipelines.
- `COMPANY_NAME` – used in greeting templates.

## Deployment

1. Push the code to your Git repository.
2. Provide environment variables in Vercel (`vercel env pull` / dashboard).
3. Deploy:

   ```bash
   vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-3074f032
   ```

4. After deployment, validate:

   ```bash
   curl https://agentic-3074f032.vercel.app/api/health
   ```

5. In Meta Business Manager, update the webhook URL and verify using the same token.

## Extending

- Update `lib/task-handlers.ts` with real integrations for order, scheduling, and billing APIs.
- Replace templates in `lib/templates.ts` with Meta-approved versions.
- Plug analytics sinks in `lib/logger.ts` and `lib/escalation.ts` to your data warehouse or incident tooling.

## Testing

```bash
npm run lint
npm run build
```

These commands validate lint rules and ensure the Next.js build is production-ready.
