'use client';

import { useQuery } from '@tanstack/react-query';
import type { Location } from '@/lib/types/location';
import { REFETCH_INTERVALS } from '@/lib/constants';

async function fetchFromProxy(): Promise<Location[]> {
  const res = await fetch('/api/locations');
  if (!res.ok) throw new Error(`Locations API responded with ${res.status}`);
  return res.json() as Promise<Location[]>;
}

export const LOCATIONS_QUERY_KEY = ['locations'] as const;

export function useLocations(initialData?: Location[]) {
  return useQuery({
    queryKey: LOCATIONS_QUERY_KEY,
    queryFn: fetchFromProxy,
    initialData,
    staleTime: Infinity,
    refetchInterval: REFETCH_INTERVALS.DEFAULT,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
    retry: 3,
  });
}
