
"use client";

import { useRef, useMemo } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/hooks/use-language";
import { BarChart as BarChartIcon, Code, FileText, Bot, File, DollarSign, User, CalendarClock } from "lucide-react";
import { collaborationLog, totalFiles, totalLinesOfCode, LogEntry } from "@/data/collaboration-log";
import { calculateCollaborationMetrics, cn } from "@/lib/utils";
import { withAuth } from "@/components/with-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Viewport } from "@/components/ui/scroll-area";


type GroupedLog = {
  [date: string]: LogEntry[];
};

type GroupedTime = {
    [date: string]: string[];
}

function CollaborationSummaryPage() {
  const { t, language } = useLanguage();
  const metrics = calculateCollaborationMetrics(collaborationLog);
  
  const promptsScrollViewportRef = useRef<Viewport>(null);
  const dateRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const hoursScrollViewportRef = useRef<Viewport>(null);
  const hoursDateRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const getLocaleDateString = (date: Date) => date.toLocaleDateString(language === 'en' ? 'en-GB' : 'sk-SK', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
  });

  const stats = [
    {
      title: t("collaboration_summary.stats.hours.title"),
      value: `${metrics.totalHours.toFixed(2)}h`,
      description: t("collaboration_summary.stats.hours.description"),
      icon: CalendarClock,
      isHoursDialogTrigger: true,
    },
    {
      title: t("collaboration_summary.stats.prompts.title"),
      value: metrics.totalPrompts.toString(),
      description: t("collaboration_summary.stats.prompts.description"),
      icon: FileText,
      isPromptsDialogTrigger: true,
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
      value: "10-15 dní",
      description: t("collaboration_summary.stats.dev_days.description"),
      icon: User,
    },
    {
      title: t("collaboration_summary.stats.cost.title"),
      value: "4 000€ - 7 500€",
      description: t("collaboration_summary.stats.cost.description"),
      icon: DollarSign,
    },
  ];

  const sortedLog = [...collaborationLog].sort((a, b) => new Date(b.promptTimestamp).getTime() - new Date(a.promptTimestamp).getTime());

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
        const [dayA, monthA, yearA] = a.date.split('. ').map(Number);
        const [dayB, monthB, yearB] = b.date.split('. ').map(Number);
        const dateA = new Date(yearA, monthA - 1, dayA);
        const dateB = new Date(yearB, monthB - 1, dayB);
        return dateA.getTime() - dateB.getTime();
    }), [groupedPrompts, t]);


  const { groupedHours, hoursChartData } = useMemo(() => {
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

    const grouped = Array.from(intervals).reduce((acc: GroupedTime, key) => {
        const [year, month, day, hour, quarter] = key.split('-').map(Number);
        const dateObj = new Date(year, month, day, hour, quarter * 15);
        const date = getLocaleDateString(dateObj);
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push(dateObj.toLocaleTimeString(language === 'en' ? 'en-GB' : 'sk-SK', { hour: '2-digit', minute: '2-digit'}));
        return acc;
    }, {});
    
    Object.values(grouped).forEach(times => times.sort());

    const chartData = Object.entries(grouped)
        .map(([date, entries]) => ({
            date: date,
            [t('collaboration_summary.stats.hours.title')]: entries.length * 0.25,
        }))
        .sort((a, b) => {
            const [dayA, monthA, yearA] = a.date.split('. ').map(Number);
            const [dayB, monthB, yearB] = b.date.split('. ').map(Number);
            const dateA = new Date(yearA, monthA - 1, dayA);
            const dateB = new Date(yearB, monthB - 1, dayB);
            return dateA.getTime() - dateB.getTime();
        });

    return { groupedHours: grouped, hoursChartData: chartData };
  }, [collaborationLog, language, t]);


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
     <Card className={cn((stat.isPromptsDialogTrigger || stat.isHoursDialogTrigger) && "cursor-pointer hover:bg-muted/50 hover:ring-2 hover:ring-primary/50 transition-all")}>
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
  )

  const renderHoursDialog = (stat: typeof stats[0]) => (
      <Dialog>
          <DialogTrigger asChild>
              <div><StatCard stat={stat} /></div>
          </DialogTrigger>
          <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
              <DialogHeader>
                  <DialogTitle>{t("collaboration_summary.stats.hours.title")}</DialogTitle>
              </DialogHeader>
              <div className="h-64 mt-4 cursor-pointer">
                  <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                          data={hoursChartData}
                          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                          onMouseMove={(e) => handleChartMouseMove(e, 'hours')}
                      >
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                          <XAxis dataKey="date" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={{ stroke: 'hsl(var(--border))' }} />
                          <YAxis allowDecimals={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={{ stroke: 'hsl(var(--border))' }} />
                          <Tooltip
                              cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                              contentStyle={{
                                  backgroundColor: 'hsl(var(--background))',
                                  borderColor: 'hsl(var(--border))',
                                  borderRadius: 'var(--radius)',
                              }}
                          />
                          <Line type="monotone" dataKey={t('collaboration_summary.stats.hours.title')} stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: "hsl(var(--primary))" }} activeDot={{ r: 8 }} />
                      </LineChart>
                  </ResponsiveContainer>
              </div>
              <ScrollArea className="flex-1 pr-6 -mr-6 mt-6" viewportRef={hoursScrollViewportRef}>
                  <div className="space-y-6">
                      {Object.entries(groupedHours).map(([date, times]) => (
                          <div key={date} ref={(el) => (hoursDateRefs.current[date] = el)}>
                              <h3 className="text-lg font-semibold mb-3">{date}</h3>
                              <div className="space-y-4 ml-2 border-l pl-6">
                                  {times.map(time => (
                                      <div key={time} className="relative">
                                          <div className="absolute -left-[27px] top-1 h-3 w-3 bg-primary rounded-full border-2 border-background"></div>
                                          <p className="text-sm text-muted-foreground leading-relaxed">{t('collaboration_summary.stats.hours.interval_log', { time })}</p>
                                      </div>
                                  ))}
                              </div>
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
                        <Tooltip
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
                                        <p className="text-sm text-muted-foreground leading-relaxed">{entry.prompt}</p>
                                        <p className="text-xs text-muted-foreground/70 mt-1">
                                            {new Date(entry.promptTimestamp).toLocaleTimeString(language === 'en' ? 'en-GB' : 'sk-SK', { hour: '2-digit', minute: '2-digit'})}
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
            {stats.map((stat, index) => {
                if (stat.isPromptsDialogTrigger) {
                    return <div key={index}>{renderPromptsDialog(stat)}</div>;
                }
                 if (stat.isHoursDialogTrigger) {
                    return <div key={index}>{renderHoursDialog(stat)}</div>;
                }
                return <StatCard key={index} stat={stat} />;
            })}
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

export default withAuth(CollaborationSummaryPage);
