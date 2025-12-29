import Link from "next/link";

const sections = [
  {
    title: "Key Capabilities",
    bullets: [
      "Intent-aware responses for greetings, inquiries, complaints, feedback, and free-form requests.",
      "Structured flows for order tracking, appointment scheduling, payment reminders, FAQs, and knowledge delivery.",
      "Multi-modal support for text, images, documents, and links with graceful fallbacks.",
      "Automatic human escalation for out-of-policy, ambiguous, or high-risk intents.",
      "Short-term conversational memory with configurable TTL per WhatsApp contact.",
      "Structured logging channel for analytics, QA, and performance tuning."
    ]
  },
  {
    title: "How It Works",
    bullets: [
      "Incoming webhook payloads are validated, normalized, and enriched with contact context.",
      "Intent detection uses deterministic rules plus optional LLM classification via OpenAI.",
      "Reusable handler pipeline orchestrates guardrails, templated responses, and task automation.",
      "Conversation memory persists recent turns in an in-memory store backed by optional cache adapters.",
      "Escalation engine captures unresolved queries and notifies human operators via configured channel."
    ]
  },
  {
    title: "Deployment Checklist",
    bullets: [
      "Create a WhatsApp Business App in Meta Business Manager and configure webhook callback URL.",
      "Set environment variables via Vercel dashboard or `vercel env` for OpenAI, verify token, and optional downstream integrations.",
      "Deploy with `vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-3074f032`.",
      "Register approved message templates within WhatsApp Business Manager before programmatic usage.",
      "Audit conversation logs regularly and retrain classifiers or templates based on analytics."
    ]
  }
];

export default function Page() {
  return (
    <main>
      <section className="card">
        <span className="badge">Production-ready</span>
        <h1>Agentic WhatsApp Automation</h1>
        <p>
          Ship an AI-assisted WhatsApp Business experience with deterministic guardrails, human
          escalation, and drop-in integrations for order, appointment, and payment workflows.
        </p>
        <p>
          Explore the <Link href="/api/docs">API docs</Link> or integrate the <code>/api/webhook</code> route with your
          WhatsApp Business callback.
        </p>
      </section>

      {sections.map((section) => (
        <section key={section.title} className="card">
          <h2>{section.title}</h2>
          <ul>
            {section.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </section>
      ))}

      <section className="card">
        <h2>Next Steps</h2>
        <ul>
          <li>
            Configure environment secrets: <code>OPENAI_API_KEY</code>, <code>WHATSAPP_VERIFY_TOKEN</code>,
            <code>SUPPORT_ESCALATION_WEBHOOK</code>, and <code>ANALYTICS_WEBHOOK</code> if applicable.
          </li>
          <li>
            Update knowledge base files in <code>lib/knowledge</code> to reflect your product catalogue, policies, and FAQs.
          </li>
          <li>
            Extend <code>lib/task-handlers.ts</code> with real integrations for order, booking, and payment systems.
          </li>
        </ul>
      </section>
    </main>
  );
}
