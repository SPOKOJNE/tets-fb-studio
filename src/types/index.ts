export type KnowledgeFile = {
  id: string;
  name: string;
  type: string;
  size: number;
  content: string; // File content as text
  dataUri: string; // File content as data URI
};
