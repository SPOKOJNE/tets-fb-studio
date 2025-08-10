"use client";

import { AppShell } from "@/components/layout/app-shell";
import { KnowledgeBaseManager } from "@/components/knowledge-base-manager";
import { ChatbotPreview } from "@/components/chatbot-preview";
import { DeploymentGenerator } from "@/components/deployment-generator";
import { LlmSettings } from "@/components/llm-settings";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="flex-1 p-4 md:p-8 space-y-8">
        <div className="grid gap-8 grid-cols-1 xl:grid-cols-3">
          <div className="xl:col-span-2 space-y-8">
            <KnowledgeBaseManager />
            <LlmSettings />
          </div>
          <div className="space-y-8">
            <ChatbotPreview />
            <DeploymentGenerator />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
