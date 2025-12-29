import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    name: "Agentic WhatsApp Automation",
    version: "0.1.0",
    routes: [
      {
        method: "GET",
        path: "/api/health",
        description: "Health check"
      },
      {
        method: "POST",
        path: "/api/webhook",
        description: "WhatsApp Business webhook endpoint for inbound messages"
      },
      {
        method: "GET",
        path: "/api/templates",
        description: "List available approved message templates"
      }
    ],
    setup: {
      environment: [
        "OPENAI_API_KEY",
        "WHATSAPP_VERIFY_TOKEN",
        "SUPPORT_ESCALATION_WEBHOOK",
        "ANALYTICS_WEBHOOK",
        "COMPANY_NAME"
      ],
      verify: "Set WHATSAPP_VERIFY_TOKEN to match the token configured in Meta Business Manager",
      deploy: "vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-3074f032"
    }
  });
}
