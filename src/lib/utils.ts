import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { LogEntry } from "@/data/collaboration-log";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}


export function calculateCollaborationMetrics(log: LogEntry[]) {
  if (log.length === 0) {
    return {
      totalPrompts: 0,
      totalVersions: 0,
      totalIntervals: 0,
      totalHours: 0,
    };
  }

  const totalPrompts = log.length;
  const totalVersions = log.length; // Each prompt generates a new version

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
  const totalHours = totalIntervals * 0.25; // Each interval is 15 minutes (0.25 hours)

  return {
    totalPrompts,
    totalVersions,
    totalIntervals,
    totalHours,
  };
}
