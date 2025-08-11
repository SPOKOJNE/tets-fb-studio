
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { KnowledgeBaseManager } from "@/components/knowledge-base-manager";
import { ChatbotPreview } from "@/components/chatbot-preview";
import { DeploymentGenerator } from "@/components/deployment-generator";
import { LlmSettings } from "@/components/llm-settings";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { withAuth } from "@/components/with-auth";
import { useAuth } from "@/context/auth-context";


function DashboardPage() {
  const { t } = useLanguage();
  
  return (
    <AppShell>
      <div className="flex-1 p-4 md:p-8 space-y-8">
        <div className="flex items-center justify-between">
           <h2 className="text-3xl font-bold tracking-tight">{t('sidebar.dashboard')}</h2>
           <div className="flex items-center gap-2">
            <Button asChild>
                <Link href="/pricing">{t('pricing')}</Link>
            </Button>
           </div>
        </div>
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

export default withAuth(DashboardPage);

    