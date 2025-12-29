'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Owner } from '@/lib/types';

const PERSONA_STORAGE_KEY = 'babyops-persona';

interface PersonaContextValue {
  persona: Owner;
  updatePersona: (newPersona: Owner) => void;
}

const PersonaContext = createContext<PersonaContextValue | undefined>(undefined);

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [persona, setPersona] = useState<Owner>(Owner.Me);

  useEffect(() => {
    // Load from localStorage on mount
    const stored = localStorage.getItem(PERSONA_STORAGE_KEY);
    if (stored && (stored === Owner.Me || stored === Owner.Wife)) {
      setPersona(stored as Owner);
    }

    // Listen for storage changes (when localStorage is updated from another tab/window)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === PERSONA_STORAGE_KEY && e.newValue) {
        if (e.newValue === Owner.Me || e.newValue === Owner.Wife) {
          setPersona(e.newValue as Owner);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const updatePersona = (newPersona: Owner) => {
    if (newPersona === Owner.Me || newPersona === Owner.Wife) {
      setPersona(newPersona);
      localStorage.setItem(PERSONA_STORAGE_KEY, newPersona);
    }
  };

  return (
    <PersonaContext.Provider value={{ persona, updatePersona }}>
      {children}
    </PersonaContext.Provider>
  );
}

export function usePersona() {
  const context = useContext(PersonaContext);
  if (context === undefined) {
    throw new Error('usePersona must be used within a PersonaProvider');
  }
  return context;
}

