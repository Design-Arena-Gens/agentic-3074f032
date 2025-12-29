import { NextResponse } from "next/server";
import { messageTemplates } from "@/lib/templates";

export async function GET() {
  return NextResponse.json({ templates: messageTemplates });
}
