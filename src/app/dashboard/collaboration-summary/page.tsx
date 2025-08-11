
"use client";

import { useRef, useMemo, useState, useEffect }
from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { BarChart as BarChartIcon, Code, FileText, Bot, File, DollarSign, User, CalendarClock, MessageSquareText, BrainCircuit, Timer, GitCommitHorizontal, Loader2 } from "lucide-react";
import { LogEntry, Activity } from "@/types";
import { calculateCollaborationMetrics, cn } from "@/lib/utils";
import { withAuth } from "@/components/with-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, TooltipArrow } from "@/components/ui/tooltip";
import type { Viewport } from "@/components/ui/scroll-area";
import { TranslationKey } from "@/lib/i18n";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { TooltipProps } from 'recharts';
import { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';
import { getCollaborationLog } from "@/services/firestore";


type GroupedLog = {
  [date: string]: LogEntry[];
};

type GroupedTimeEntry = Activity & {
  time: string;
  prompt: string;
}

type GroupedTimeCollection = {
    [date: string]: GroupedTimeEntry[];
}

const CustomTooltip = ({ active, payload, label }: TooltipProps<ValueType, NameType>) => {
  const { t } = useLanguage();
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl">
        <p className="font-bold text-muted-foreground mb-2">{label}</p>
        <div className="space-y-1">
            <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t('collaboration_summary.stats.hours.chart_tooltip.ai_time')}</span>
                <span className="font-bold">{data.ai_hours.toFixed(2)} h</span>
            </div>
            <div className="flex justify-between gap-4">
                 <span className="text-muted-foreground">{t('collaboration_summary.stats.hours.chart_tooltip.estimated_time')}</span>
                <span className="font-bold">{data.estimated_hours.toFixed(2)} h</span>
            </div>
            <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">{t('collaboration_summary.stats.hours.chart_tooltip.savings')}</span>
                <span className="font-bold text-primary">{data.savings.toFixed(0)}%</span>
            </div>
        </div>
      </div>
    );
  }
  return null;
};


function CollaborationSummaryPage() {
  const { t, language } = useLanguage();
  const [collaborationLog, setCollaborationLog] = useState<LogEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLog = async () => {
      setIsLoading(true);
      const log = await getCollaborationLog();
      setCollaborationLog(log);
      setIsLoading(false);
    }
    fetchLog();
  }, []);

  const metrics = useMemo(() => calculateCollaborationMetrics(collaborationLog), [collaborationLog]);
  
  const promptsScrollViewportRef = useRef<Viewport>(null);
  const dateRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const hoursScrollViewportRef = useRef<Viewport>(null);
  const hoursDateRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const getLocaleDateString = (date: Date) => date.toLocaleDateString(language === 'en' ? 'en-GB' : 'sk-SK', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'Europe/Bratislava'
  });

  const getLocaleTimeString = (date: Date) => date.toLocaleTimeString(language === 'en' ? 'en-GB' : 'sk-SK', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/Bratislava'
  });
  
  const formatEstimatedTime = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  }
  
  const getLocalizedText = (text: string | { [key: string]: string }) => {
    if (typeof text === 'string') return text;
    return text[language] || text['sk'];
  }

  const stats = [
    {
      title: t("collaboration_summary.stats.hours.title"),
      value: `${metrics.totalHours.toFixed(2)}h`,
      description: t("collaboration_summary.stats.hours.description"),
      icon: CalendarClock,
      isHoursDialogTrigger: true,
      group: 'ai'
    },
    {
      title: t("collaboration_summary.stats.prompts.title"),
      value: metrics.totalPrompts.toString(),
      description: t("collaboration_summary.stats.prompts.description"),
      icon: FileText,
      isPromptsDialogTrigger: true,
      group: 'ai'
    },
    {
      title: t("collaboration_summary.stats.files.title"),
      value: metrics.totalFiles.toString(),
      description: t("collaboration_summary.stats.files.description"),
      icon: File,
      group: 'ai'
    },
     {
      title: t("collaboration_summary.stats.lines.title"),
      value: metrics.totalChangedLines.toLocaleString('sk-SK'),
      description: t("collaboration_summary.stats.lines.description"),
      icon: Code,
      group: 'ai'
    },
    {
      title: t("collaboration_summary.stats.dev_days.title"),
      value: `${metrics.estimatedDevDays.min}-${metrics.estimatedDevDays.max} dní`,
      description: t("collaboration_summary.stats.dev_days.description"),
      icon: User,
      group: 'manual'
    },
    {
      title: t("collaboration_summary.stats.cost.title"),
      value: `${metrics.estimatedCost.min.toLocaleString('sk-SK')}€ - ${metrics.estimatedCost.max.toLocaleString('sk-SK')}€`,
      description: t("collaboration_summary.stats.cost.description"),
      icon: DollarSign,
      group: 'manual'
    },
  ];

  const sortedLog = useMemo(() => [...collaborationLog].sort((a, b) => new Date(b.promptTimestamp).getTime() - new Date(a.promptTimestamp).getTime()), [collaborationLog]);

  const groupedPrompts = useMemo(() => sortedLog.reduce((acc: GroupedLog, entry) => {
    const date = getLocaleDateString(new Date(entry.promptTimestamp));
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(entry);
    return acc;
  }, {}), [sortedLog, language]);
  
  const promptsChartData = useMemo(() => Object.entries(groupedPrompts)
    .map(([date, entries]) => ({
      date: date,
      [t('collaboration_summary.prompts_history.chart_label')]: entries.length,
    }))
    .sort((a, b) => {
        const [dayA, monthA, yearA] = a.date.split('.').map(s => s.trim()).map(Number);
        const [dayB, monthB, yearB] = b.date.split('.').map(s => s.trim()).map(Number);
        if (isNaN(dayA) || isNaN(dayB)) return 0;
        const dateA = new Date(yearA, monthA - 1, dayA);
        const dateB = new Date(yearB, monthB - 1, dayB);
        return dateA.getTime() - dateB.getTime();
    }), [groupedPrompts, t]);


  const { groupedHours, hoursChartData, dailySummaries } = useMemo(() => {
    const grouped: GroupedTimeCollection = {};
    const summaries: {[key: string]: { ai_hours: number, estimated_hours: number, savings: number }} = {};

    collaborationLog.forEach(entry => {
        const dateObj = new Date(entry.promptTimestamp);
        const date = getLocaleDateString(dateObj);
        if (!grouped[date]) {
            grouped[date] = [];
        }
        entry.activities.forEach(activity => {
             grouped[date].push({
                ...activity,
                summary: getLocalizedText(activity.summary),
                time: getLocaleTimeString(dateObj),
                prompt: getLocalizedText(entry.prompt),
            });
        })
    });

    Object.values(grouped).forEach(entries => entries.sort((a,b) => b.time.localeCompare(a.time)));

    const intervals = new Set<string>();
    collaborationLog.forEach(entry => {
        const d = new Date(entry.promptTimestamp);
        const year = d.getUTCFullYear();
        const month = d.getUTCMonth();
        const day = d.getUTCDate();
        const hour = d.getUTCHours();
        const quarter = Math.floor(d.getUTCMinutes() / 15);
        const intervalKey = `${year}-${month}-${day}-${hour}-${quarter}`;
        intervals.add(intervalKey);
    });

    const totalHoursPerDay = Array.from(intervals).reduce((acc: {[key: string]: number}, key) => {
        const [year, month, day] = key.split('-').map(Number);
        const date = getLocaleDateString(new Date(Date.UTC(year, month, day)));
        if (!acc[date]) {
            acc[date] = 0;
        }
        acc[date] += 0.25;
        return acc;
    }, {});
    
    const totalEstimatedMinutesPerDay = collaborationLog.reduce((acc: {[key: string]: number}, entry) => {
        const date = getLocaleDateString(new Date(entry.promptTimestamp));
        if (!acc[date]) {
            acc[date] = 0;
        }
        acc[date] += entry.activities.reduce((sum, act) => sum + act.estimatedTimeMinutes, 0);
        return acc;
    }, {});


    const chartData = Object.entries(totalHoursPerDay)
        .map(([date, hours]) => {
            const estimatedMinutes = totalEstimatedMinutesPerDay[date] || 0;
            const estimatedHours = estimatedMinutes / 60;
            const savings = estimatedHours > 0 ? (1 - (hours / estimatedHours)) * 100 : 0;
            
            summaries[date] = {
                ai_hours: hours,
                estimated_hours: estimatedHours,
                savings: savings,
            };

            return {
                date: date,
                [t('collaboration_summary.stats.hours.title')]: hours,
                ai_hours: hours,
                estimated_hours: estimatedHours,
                savings: savings,
            }
        })
        .sort((a, b) => {
            const [dayA, monthA, yearA] = a.date.split('.').map(s => s.trim()).map(Number);
            const [dayB, monthB, yearB] = b.date.split('.').map(s => s.trim()).map(Number);
            if (isNaN(dayA) || isNaN(dayB)) return 0;
            const dateA = new Date(yearA, monthA - 1, dayA);
            const dateB = new Date(yearB, monthB - 1, dayB);
            return dateA.getTime() - dateB.getTime();
        });

    return { groupedHours: grouped, hoursChartData: chartData, dailySummaries: summaries };
  }, [collaborationLog, language, t]);

   const sortedGroupedHours = useMemo(() => {
    return Object.entries(groupedHours).sort(([dateA], [dateB]) => {
      const [dayA, monthA, yearA] = dateA.split('.').map(s => s.trim()).map(Number);
      const [dayB, monthB, yearB] = dateB.split('.').map(s => s.trim()).map(Number);
      if (isNaN(dayA) || isNaN(dayB)) return 0;
      const dateObjA = new Date(yearA, monthA - 1, dayA);
      const dateObjB = new Date(yearB, monthB - 1, dayB);
      return dateObjB.getTime() - dateObjA.getTime();
    });
  }, [groupedHours]);


  const handleChartMouseMove = (e: any, type: 'prompts' | 'hours') => {
    if (e.activePayload && e.activePayload.length > 0) {
      const date = e.activePayload[0].payload.date;
      const element = type === 'prompts' ? dateRefs.current[date] : hoursDateRefs.current[date];
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };


  const StatCard = ({ stat }: { stat: typeof stats[0] }) => (
     <Card className={cn("flex flex-col", (stat.isPromptsDialogTrigger || stat.isHoursDialogTrigger) && "cursor-pointer hover:bg-muted/50 hover:ring-2 hover:ring-primary/50 transition-all")}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
                {stat.title}
            </CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-center">
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
                {stat.description}
            </p>
        </CardContent>
    </Card>
  )

  const renderHoursDialog = (stat: typeof stats[0]) => (
      <Dialog>
          <DialogTrigger asChild>
              <div><StatCard stat={stat} /></div>
          </DialogTrigger>
          <DialogContent className="max-w-6xl h-[80vh] flex flex-col">
              <DialogHeader>
                  <DialogTitle>{t("collaboration_summary.stats.hours.title")}</DialogTitle>
              </DialogHeader>
              <div className="h-32 mt-4 cursor-pointer">
                  <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                          data={hoursChartData}
                          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                          onMouseMove={(e) => handleChartMouseMove(e, 'hours')}
                      >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                          <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 9 }} tickLine={false} axisLine={{ stroke: 'hsl(var(--border))' }} />
                          <YAxis allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={{ stroke: 'hsl(var(--border))' }} />
                          <RechartsTooltip
                              cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                              content={<CustomTooltip />}
                          />
                          <Line type="monotone" dataKey="ai_hours" name={t('collaboration_summary.stats.hours.chart_tooltip.ai_time')} stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} activeDot={{ r: 8 }} />
                      </LineChart>
                  </ResponsiveContainer>
              </div>
              <ScrollArea className="flex-1 pr-6 -mr-6 mt-6" viewportRef={hoursScrollViewportRef}>
                  <div className="space-y-6">
                      {sortedGroupedHours.map(([date, entries]) => (
                          <div key={date} ref={(el) => (hoursDateRefs.current[date] = el)}>
                              <div className="flex justify-between items-baseline mb-3">
                                <h3 className="text-lg font-semibold">{date}</h3>
                                {dailySummaries[date] && (
                                    <div className="text-xs text-muted-foreground space-x-4">
                                        <span>{t('collaboration_summary.stats.hours.chart_tooltip.ai_time')}: <span className="font-bold text-foreground">{dailySummaries[date].ai_hours.toFixed(2)}h</span></span>
                                        <span>{t('collaboration_summary.stats.hours.chart_tooltip.estimated_time')}: <span className="font-bold text-foreground">{dailySummaries[date].estimated_hours.toFixed(2)}h</span></span>
                                        <span>{t('collaboration_summary.stats.hours.chart_tooltip.savings')}: <span className="font-bold text-primary">{dailySummaries[date].savings.toFixed(0)}%</span></span>
                                    </div>
                                )}
                              </div>
                              <Card>
                                 <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[100px] h-6 py-1 text-xs">{t('collaboration_summary.stats.hours.table.time')}</TableHead>
                                            <TableHead className="h-6 py-1 text-xs">{t('collaboration_summary.stats.hours.table.activity')}</TableHead>
                                            <TableHead className="w-[150px] text-right h-6 py-1 text-xs">{t('collaboration_summary.stats.hours.table.changed_lines')}</TableHead>
                                            <TableHead className="w-[150px] text-right h-6 py-1 text-xs">{t('collaboration_summary.stats.hours.table.estimated_time')}</TableHead>
                                            <TableHead className="w-[100px] text-center h-6 py-1 text-xs">{t('collaboration_summary.stats.hours.table.prompt')}</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {entries.map((entry, index) => (
                                          <TableRow key={`${entry.time}-${index}`} className="relative h-auto">
                                              <TableCell className="font-medium py-1 text-xs">{entry.time}</TableCell>
                                              <TableCell className="py-1 text-xs">{entry.summary}</TableCell>
                                              <TableCell className="text-right py-1 text-xs">{entry.changedLines}</TableCell>
                                               <TableCell className="text-right py-1 text-xs">{formatEstimatedTime(entry.estimatedTimeMinutes)}</TableCell>
                                              <TableCell className="text-center py-1 text-xs">
                                                <TooltipProvider>
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            <MessageSquareText className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer inline-block" />
                                                        </TooltipTrigger>
                                                        <TooltipContent side="top" className="max-w-md bg-tooltip-bg border-primary/30 text-foreground text-xs font-normal">
                                                            <p className="font-bold mb-2">{t('collaboration_summary.prompt_detail_title')}</p>
                                                            <p>{entry.prompt}</p>
                                                            <TooltipArrow className="fill-tooltip-bg" width={16} height={8}/>
                                                        </TooltipContent>
                                                    </Tooltip>
                                                </TooltipProvider>
                                              </TableCell>
                                          </TableRow>
                                        ))}
                                    </TableBody>
                                 </Table>
                              </Card>
                          </div>
                      ))}
                  </div>
              </ScrollArea>
          </DialogContent>
      </Dialog>
  );

  const renderPromptsDialog = (stat: typeof stats[0]) => (
     <Dialog>
        <DialogTrigger asChild>
            <div><StatCard stat={stat} /></div>
        </DialogTrigger>
        <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
            <DialogHeader>
                <DialogTitle>{t('collaboration_summary.prompts_history.title')}</DialogTitle>
            </DialogHeader>
            <div className="h-64 mt-4 cursor-pointer">
                 <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                      data={promptsChartData} 
                      margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                      onMouseMove={(e) => handleChartMouseMove(e, 'prompts')}
                      >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={{ stroke: 'hsl(var(--border))' }} />
                        <YAxis allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={{ stroke: 'hsl(var(--border))' }} />
                        <RechartsTooltip
                            cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                            contentStyle={{
                                backgroundColor: 'hsl(var(--background))',
                                borderColor: 'hsl(var(--border))',
                                borderRadius: 'var(--radius)',
                            }}
                        />
                        <Line type="monotone" dataKey={t('collaboration_summary.prompts_history.chart_label')} stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <ScrollArea className="flex-1 pr-6 -mr-6 mt-6" viewportRef={promptsScrollViewportRef}>
                <div className="space-y-6">
                    {Object.entries(groupedPrompts).map(([date, entries]) => (
                        <div key={date} ref={(el) => (dateRefs.current[date] = el)}>
                            <h3 className="text-lg font-semibold mb-3">{date}</h3>
                            <div className="space-y-4 ml-2 border-l pl-6">
                                {entries.map(entry => (
                                    <div key={entry.version} className="relative">
                                         <div className="absolute -left-[27px] top-1 h-3 w-3 bg-primary rounded-full border-2 border-background"></div>
                                        <p className="text-sm text-muted-foreground leading-relaxed">{getLocalizedText(entry.prompt)}</p>
                                        <p className="text-xs text-muted-foreground/70 mt-1">
                                            {getLocaleTimeString(new Date(entry.promptTimestamp))}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
        </DialogContent>
    </Dialog>
  )

  const renderStat = (stat: typeof stats[0], index: number) => {
    if (stat.isPromptsDialogTrigger) {
        return <div key={index}>{renderPromptsDialog(stat)}</div>;
    }
    if (stat.isHoursDialogTrigger) {
        return <div key={index}>{renderHoursDialog(stat)}</div>;
    }
    return <StatCard key={index} stat={stat} />;
  }
  
  if (isLoading) {
    return (
        <AppShell>
            <div className="flex-1 p-4 md:p-8 space-y-8 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        </AppShell>
    )
  }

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

        <div className="space-y-8">
            <div>
                 <h3 className="text-xl font-semibold tracking-tight mb-4 flex items-center gap-2">
                    <BrainCircuit className="h-6 w-6 text-primary" />
                    {t('collaboration_summary.ai_metrics_title')}
                </h3>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {stats.filter(s => s.group === 'ai').map(renderStat)}
                </div>
            </div>

             <div>
                <h3 className="text-xl font-semibold tracking-tight mb-4 flex items-center gap-2">
                    <Timer className="h-6 w-6 text-primary" />
                    {t('collaboration_summary.manual_estimates_title')}
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                     {stats.filter(s => s.group === 'manual').map(renderStat)}
                </div>
            </div>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChartIcon className="h-6 w-6" />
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

export default withAuth(CollaborationSummaryPage, { requiredPermission: 'view_ai_development_overview' });

    