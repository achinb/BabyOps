'use client';

import { DataProvider } from '@/lib/providers/DataProvider';
import { PersonaProvider } from '@/lib/providers/PersonaProvider';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function DataProviderWrapper({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const spaceId = searchParams.get('space') || 'default-space';

  return (
    <DataProvider spaceId={spaceId}>
      {children}
    </DataProvider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PersonaProvider>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
        <DataProviderWrapper>{children}</DataProviderWrapper>
      </Suspense>
    </PersonaProvider>
  );
}

