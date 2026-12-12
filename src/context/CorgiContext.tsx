import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

interface CorgiContextValue {
  corgiVisible: boolean;
  toggleCorgi: () => void;
}

const CorgiContext = createContext<CorgiContextValue | null>(null);
const STORAGE_KEY = 'glassos-corgi-visible';

export function CorgiProvider({ children }: { children: ReactNode }) {
  const [corgiVisible, setCorgiVisible] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') return false;
    } catch {
      // ignore storage errors
    }
    return true;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(corgiVisible));
    } catch {
      // ignore storage errors
    }
  }, [corgiVisible]);

  const toggleCorgi = () => setCorgiVisible((prev) => !prev);

  return (
    <CorgiContext.Provider value={{ corgiVisible, toggleCorgi }}>
      {children}
    </CorgiContext.Provider>
  );
}

export function useCorgi() {
  const ctx = useContext(CorgiContext);
  if (!ctx) {
    throw new Error('useCorgi must be used inside a CorgiProvider');
  }
  return ctx;
}
