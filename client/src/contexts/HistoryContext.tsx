import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

export interface HistoryEntry {
  id: string;
  calculatorType: string;
  calculatorName: string;
  inputs: Record<string, string | number>;
  result: Record<string, string | number>;
  timestamp: Date;
  shareToken?: string;
}

interface HistoryContextValue {
  history: HistoryEntry[];
  addEntry: (entry: Omit<HistoryEntry, "id" | "timestamp">) => HistoryEntry;
  clearHistory: () => void;
  removeEntry: (id: string) => void;
}

const HistoryContext = createContext<HistoryContextValue | null>(null);

const STORAGE_KEY = "terbit_calc_history";
const MAX_ENTRIES = 100;

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as HistoryEntry[];
        return parsed.map((e) => ({ ...e, timestamp: new Date(e.timestamp) }));
      }
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history]);

  const addEntry = useCallback((entry: Omit<HistoryEntry, "id" | "timestamp">): HistoryEntry => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date(),
    };
    setHistory((prev) => [newEntry, ...prev].slice(0, MAX_ENTRIES));
    return newEntry;
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  return (
    <HistoryContext.Provider value={{ history, addEntry, clearHistory, removeEntry }}>
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistory() {
  const ctx = useContext(HistoryContext);
  if (!ctx) throw new Error("useHistory must be used within HistoryProvider");
  return ctx;
}
