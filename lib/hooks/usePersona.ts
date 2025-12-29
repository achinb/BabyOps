'use client';

import { useState, useEffect } from 'react';
import { Owner } from '@/lib/types';

const PERSONA_STORAGE_KEY = 'babyops-persona';

export function usePersona() {
  const [persona, setPersona] = useState<Owner>(Owner.Me);

  useEffect(() => {
    // Load from localStorage on mount
    const stored = localStorage.getItem(PERSONA_STORAGE_KEY);
    if (stored && (stored === Owner.Me || stored === Owner.Wife)) {
      setPersona(stored as Owner);
    }
  }, []);

  const updatePersona = (newPersona: Owner) => {
    if (newPersona === Owner.Me || newPersona === Owner.Wife) {
      setPersona(newPersona);
      localStorage.setItem(PERSONA_STORAGE_KEY, newPersona);
    }
  };

  return { persona, updatePersona };
}

