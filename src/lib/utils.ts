import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { LogEntry } from "@/data/collaboration-log";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const LINES_PER_DAY = 200; // Average lines of code a developer can write/manage per day
const MIN_DAILY_RATE = 400; // Minimum daily rate for a developer
const MAX_DAILY_RATE = 500; // Maximum daily rate for a developer


export function calculateCollaborationMetrics(log: LogEntry[]) {
  if (log.length === 0) {
    return {
      totalPrompts: 0,
      totalVersions: 0,
      totalIntervals: 0,
      totalHours: 0,
      totalChangedLines: 0,
      totalEstimatedMinutes: 0,
      estimatedDevDays: { min: 0, max: 0 },
      estimatedCost: { min: 0, max: 0 },
      totalFiles: 80, // Currently a static value, can be made dynamic later
    };
  }

  const totalPrompts = log.length;
  const totalVersions = log.length;

  const { totalChangedLines, totalEstimatedMinutes } = log.reduce(
    (acc, entry) => {
      entry.activities.forEach(activity => {
        acc.totalChangedLines += activity.changedLines;
        acc.totalEstimatedMinutes += activity.estimatedTimeMinutes;
      });
      return acc;
    },
    { totalChangedLines: 0, totalEstimatedMinutes: 0 }
  );

  const uniqueIntervals = new Set<string>();
  log.forEach(entry => {
    const d = new Date(entry.promptTimestamp);
    const year = d.getUTCFullYear();
    const month = d.getUTCMonth();
    const day = d.getUTCDate();
    const hour = d.getUTCHours();
    const quarter = Math.floor(d.getUTCMinutes() / 15);
    const intervalKey = `${year}-${month}-${day}-${hour}-${quarter}`;
    uniqueIntervals.add(intervalKey);
  });
  
  const totalIntervals = uniqueIntervals.size;
  const totalHours = totalIntervals * 0.25;

  const estimatedDays = Math.max(1, Math.round(totalChangedLines / LINES_PER_DAY));

  return {
    totalPrompts,
    totalVersions,
    totalIntervals,
    totalHours,
    totalChangedLines,
    totalEstimatedMinutes,
    estimatedDevDays: {
      min: estimatedDays,
      max: Math.round(estimatedDays * 1.5)
    },
    estimatedCost: {
      min: Math.round(estimatedDays * MIN_DAILY_RATE),
      max: Math.round(estimatedDays * 1.5 * MAX_DAILY_RATE)
    },
    totalFiles: 80, // Static for now
  };
}
