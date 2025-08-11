"use client";

import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { BarChart, Clock, Code, FileText, Bot, File, DollarSign, User, CalendarClock } from "lucide-react";
import { collaborationLog, totalFiles, totalLinesOfCode } from "@/data/collaboration-log";
import { calculateCollaborationMetrics } from "@/lib/utils";
import { withAuth } from "@/components/with-auth";

function CollaborationSummaryPage() {
  const { t } = useLanguage();
  const metrics = calculateCollaborationMetrics(collaborationLog);

  const stats = [
    {
      title: t("collaboration_summary.stats.hours.title"),
      value: `${metrics.totalHours.toFixed(2)}h (${metrics.totalIntervals} x 15min)`,
      description: t("collaboration_summary.stats.hours.description"),
      icon: CalendarClock,
    },
    {
      title: t("collaboration_summary.stats.prompts.title"),
      value: metrics.totalPrompts.toString(),
      description: t("collaboration_summary.stats.prompts.description"),
      icon: FileText,
    },
    {
      title: t("collaboration_summary.stats.versions.title"),
      value: metrics.totalVersions.toString(),
      description: t("collaboration_summary.stats.versions.description"),
      icon: Bot,
    },
    {
      title: t("collaboration_summary.stats.files.title"),
      value: totalFiles.toString(),
      description: t("collaboration_summary.stats.files.description"),
      icon: File,
    },
     {
      title: t("collaboration_summary.stats.lines.title"),
      value: totalLinesOfCode.toLocaleString('sk-SK'),
      description: t("collaboration_summary.stats.lines.description"),
      icon: Code,
    },
    {
      title: t("collaboration_summary.stats.dev_days.title"),
      value: "10-15",
      description: t("collaboration_summary.stats.dev_days.description"),
      icon: User,
    },
    {
      title: t("collaboration_summary.stats.cost.title"),
      value: "3 500€ - 7 500€",
      description: t("collaboration_summary.stats.cost.description"),
      icon: DollarSign,
    },
  ];

  return (
    <AppShell>
      <div className="flex-1 p-4 md:p-8 space-y-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{t("collaboration_summary.title")}</h2>
            <p className="text-muted-foreground">
              {t("collaboration_summary.subtitle")}
            </p>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
            <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                    {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                    {stat.description}
                </p>
                </CardContent>
            </Card>
            ))}
        </div>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart className="h-6 w-6" />
                    {t("collaboration_summary.conclusion.title")}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
               <p>{t("collaboration_summary.conclusion.p1")}</p>
               <p>{t("collaboration_summary.conclusion.p2")}</p>
            </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

export default withAuth(CollaborationSummaryPage);
