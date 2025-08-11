export type KnowledgeFile = {
  id: string;
  name: string;
  type: string;
  size: number;
  content: string; // File content as text
  dataUri: string; // File content as data URI
};

export type Role = {
    id: string;
    name: string; // This can be a translation key
    permissions: string[];
};

export type UserProfile = {
    uid: string;
    email: string;
    displayName?: string;
    roleIds: string[];
    permissions: string[];
};

// Types for Collaboration Log (Individual Entries)
export type Activity = {
  summary: string | { [key: string]: string }; // For i18n
  changedLines: number;
  estimatedTimeMinutes: number;
};

export type LogEntry = {
  id: string; // Document ID from Firestore
  prompt: string | { [key: string]: string }; // For i18n
  activities: Activity[];
  promptTimestamp: string; // ISO String
  version: number;
  versionTimestamp: string; // ISO String
};


// Type for Aggregated Daily Summaries
export type CollaborationSummary = {
  date: string; // YYYY-MM-DD format
  totalAiHours: number;
  totalEstimatedHours: number;
  totalPrompts: number;
  totalChangedLines: number;
  totalEstimatedMinutes: number;
}
