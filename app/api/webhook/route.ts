import { NextRequest, NextResponse } from "next/server";
import { memoryStore } from "@/lib/conversation-memory";
import { detectIntent } from "@/lib/intent-detector";
import { handleIntent } from "@/lib/task-handlers";
import { buildWhatsAppPayload } from "@/lib/response-builder";
import { parseWhatsAppBody } from "@/lib/whatsapp-parser";
import { logEscalation, logInteraction } from "@/lib/logger";
import { notifyHumanOperator } from "@/lib/escalation";
import type { ConversationTurn } from "@/lib/types";

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN ?? "development-token";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return new NextResponse(challenge ?? "", { status: 200 });
  }

  return new NextResponse("Forbidden", { status: 403 });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const messages = parseWhatsAppBody(body);
  if (!messages.length) {
    return NextResponse.json({ status: "ignored" }, { status: 200 });
  }

  const results = [];

  for (const message of messages) {
    const context = memoryStore.hydrate(message.from);
    const userTurn: ConversationTurn = {
      role: "user",
      content: message.text ?? "[non-text message]",
      timestamp: Date.now()
    };
    memoryStore.upsert({
      contactId: message.from,
      profileName: message.profileName,
      turn: userTurn
    });

    const intentDecision = await detectIntent(message, context);
    const automationResponse = await handleIntent(intentDecision.intent, message, context);

    let assistantContent: string = automationResponse.type;
    const payloadText = automationResponse.payload?.text;
    if (typeof payloadText === "string") {
      assistantContent = payloadText;
    } else if (
      payloadText &&
      typeof payloadText === "object" &&
      "body" in (payloadText as Record<string, unknown>) &&
      typeof (payloadText as Record<string, unknown>).body === "string"
    ) {
      assistantContent = (payloadText as Record<string, unknown>).body as string;
    }

    const assistantTurn: ConversationTurn = {
      role: "assistant",
      content: assistantContent,
      timestamp: Date.now()
    };

    memoryStore.upsert({
      contactId: message.from,
      profileName: message.profileName,
      turn: assistantTurn,
      intent: intentDecision.intent
    });

    await logInteraction({
      message,
      response: automationResponse,
      intentDecision,
      context
    });

    if (automationResponse.escalate) {
      const record = {
        contactId: message.from,
        requestedAt: new Date().toISOString(),
        reason:
          (typeof automationResponse.payload?.reason === "string"
            ? automationResponse.payload?.reason
            : intentDecision.intent) ?? "manual",
        transcript: [...context.history, userTurn, assistantTurn]
      };
      await logEscalation(record);
      await notifyHumanOperator(record);
    }

    const payload = buildWhatsAppPayload(automationResponse);
    if (process.env.NODE_ENV !== "production") {
      console.info("whatsapp_response_preview", JSON.stringify(payload));
    }
    results.push({
      to: message.from,
      payload
    });
  }

  return NextResponse.json({ success: true, messages: results }, { status: 200 });
}
