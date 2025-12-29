import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agentic WhatsApp Automation",
  description: "AI-powered WhatsApp automation agent for customer operations"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 min-h-screen font-sans">
        {children}
      </body>
    </html>
  );
}
