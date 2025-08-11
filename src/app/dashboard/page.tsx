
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
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { recalculateAndSaveSummaries } from "@/services/firestore";


function DashboardPage() {
  const { t } = useLanguage();
  const { userProfile } = useAuth();
  const { toast } = useToast();
  const [isRecalculating, setIsRecalculating] = useState(false);

  const isAdmin = userProfile?.roleIds.includes('admin');

  const handleRecalculate = async () => {
    setIsRecalculating(true);
    try {
        await recalculateAndSaveSummaries();
        toast({
            title: t("success"),
            description: "Sumárne dáta boli úspešne prepočítané a uložené.",
        });
        // Optionally refresh the page or relevant data
        window.location.reload();
    } catch (error) {
        console.error("Failed to recalculate summaries:", error);
        toast({
            variant: "destructive",
            title: t("error"),
            description: "Nepodarilo sa prepočítať sumáre.",
        });
    } finally {
        setIsRecalculating(false);
    }
  }
  
  return (
    <AppShell>
      <div className="flex-1 p-4 md:p-8 space-y-8">
        <div className="flex items-center justify-between">
           <h2 className="text-3xl font-bold tracking-tight">{t('sidebar.dashboard')}</h2>
           <div className="flex items-center gap-2">
            {isAdmin && (
                <Button onClick={handleRecalculate} disabled={isRecalculating}>
                    {isRecalculating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Prepočítať sumáre
                </Button>
            )}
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

    