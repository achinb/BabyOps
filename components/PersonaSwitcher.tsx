'use client';

import { Owner } from '@/lib/types';
import { usePersona } from '@/lib/providers/PersonaProvider';

export function PersonaSwitcher() {
  const { persona, updatePersona } = usePersona();

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600">Viewing as:</span>
      <select
        value={persona}
        onChange={(e) => updatePersona(e.target.value as Owner)}
        className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value={Owner.Me}>Me</option>
        <option value={Owner.Wife}>Wife</option>
      </select>
    </div>
  );
}

