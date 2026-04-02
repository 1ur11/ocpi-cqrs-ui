'use client';

import { useQuery } from '@tanstack/react-query';
import type { SessionReadModel } from '@/lib/types/session';
import { REFETCH_INTERVALS } from '@/lib/constants';

async function fetchFromProxy(): Promise<SessionReadModel[]> {
  const res = await fetch('/api/sessions');
  if (!res.ok) throw new Error(`Sessions API responded with ${res.status}`);
  return res.json() as Promise<SessionReadModel[]>;
}

export const SESSIONS_QUERY_KEY = ['sessions'] as const;

export function useSessions(initialData?: SessionReadModel[]) {
  return useQuery({
    queryKey: SESSIONS_QUERY_KEY,
    queryFn: fetchFromProxy,
    initialData,
    // Data is considered fresh until invalidated (SSE) or the safety-net interval fires.
    // We never want automatic staleness — the SSE signal owns freshness in Phase 2.
    // For Phase 1 polling we rely solely on refetchInterval.
    staleTime: Infinity,
    refetchInterval: REFETCH_INTERVALS.DEFAULT,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    retry: 3,
  });
}
