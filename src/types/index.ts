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
