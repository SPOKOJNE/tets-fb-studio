"use client";

import { createContext, useState, ReactNode, Dispatch, SetStateAction } from 'react';
import type { KnowledgeFile } from '@/types';

interface AppContextType {
  files: KnowledgeFile[];
  setFiles: Dispatch<SetStateAction<KnowledgeFile[]>>;
}

export const AppContext = createContext<AppContextType>({
  files: [],
  setFiles: () => {},
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [files, setFiles] = useState<KnowledgeFile[]>([]);

  return (
    <AppContext.Provider value={{ files, setFiles }}>
      {children}
    </AppContext.Provider>
  );
};
