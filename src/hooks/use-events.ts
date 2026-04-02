'use client';

import { useQuery } from '@tanstack/react-query';
import type { EventStoreResponse } from '@/lib/types/event';
import { REFETCH_INTERVALS } from '@/lib/constants';

async function fetchFromProxy(): Promise<EventStoreResponse> {
  const res = await fetch('/api/events');
  if (!res.ok) throw new Error(`Events API responded with ${res.status}`);
  return res.json() as Promise<EventStoreResponse>;
}

export const EVENTS_QUERY_KEY = ['events'] as const;

export function useEvents(initialData?: EventStoreResponse) {
  return useQuery({
    queryKey: EVENTS_QUERY_KEY,
    queryFn: fetchFromProxy,
    initialData,
    staleTime: Infinity,
    refetchInterval: REFETCH_INTERVALS.DEFAULT,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    retry: 3,
  });
}
