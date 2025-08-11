import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { LogEntry, CollaborationSummary } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const LINES_PER_DAY = 200; // Average lines of code a developer can write/manage per day
const MIN_DAILY_RATE = 400; // Minimum daily rate for a developer
const MAX_DAILY_RATE = 500; // Maximum daily rate for a developer


export function calculateCollaborationMetrics(summaries: CollaborationSummary[]) {
  if (summaries.length === 0) {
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

  const { totalChangedLines, totalEstimatedMinutes, totalHours, totalPrompts } = summaries.reduce(
    (acc, summary) => {
      acc.totalChangedLines += summary.totalChangedLines;
      acc.totalEstimatedMinutes += summary.totalEstimatedMinutes;
      acc.totalHours += summary.totalAiHours;
      acc.totalPrompts += summary.totalPrompts;
      return acc;
    },
    { totalChangedLines: 0, totalEstimatedMinutes: 0, totalHours: 0, totalPrompts: 0 }
  );
  
  const estimatedDays = Math.max(1, Math.round(totalChangedLines / LINES_PER_DAY));

  return {
    totalPrompts,
    totalVersions: totalPrompts, // Assuming one version per prompt for now
    totalIntervals: totalHours / 0.25, // Reverse calculation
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
