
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
import { initializeAdminUser } from "@/services/firestore";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ShieldCheck } from "lucide-react";

function DashboardPage() {
  const { t } = useLanguage();
  const { user, userProfile } = useAuth();
  const { toast } = useToast();
  const [isInitializing, setIsInitializing] = useState(false);

  const handleInitAdmin = async () => {
    if (!user) return;
    setIsInitializing(true);
    try {
      await initializeAdminUser(user);
      toast({
        title: t("success"),
        description: "Administrátorská rola bola úspešne inicializovaná. Obnovte stránku pre zobrazenie zmien.",
      });
      // Optional: force a reload to reflect permission changes immediately
      window.location.reload();
    } catch (error) {
      console.error("Admin initialization failed", error);
      toast({
        variant: "destructive",
        title: t("error"),
        description: "Inicializácia zlyhala. Skontrolujte oprávnenia vo Firestore a skúste to znova.",
      });
    } finally {
      setIsInitializing(false);
    }
  };
  
  const isAdmin = userProfile?.roleIds.includes('admin');

  return (
    <AppShell>
      <div className="flex-1 p-4 md:p-8 space-y-8">
        <div className="flex items-center justify-between">
           <h2 className="text-3xl font-bold tracking-tight">{t('sidebar.dashboard')}</h2>
           <div className="flex items-center gap-2">
            {!isAdmin && (
                <Button onClick={handleInitAdmin} disabled={isInitializing} variant="outline">
                {isInitializing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ShieldCheck className="mr-2 h-4 w-4" />}
                Inicializuj admina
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
