'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  ActiveSimulation,
  EvModel,
  SimulateChargingDto,
} from '@/lib/types/simulator';
import { REFETCH_INTERVALS } from '@/lib/constants';
import { LOCATIONS_QUERY_KEY } from './use-locations';
import { SESSIONS_QUERY_KEY } from './use-sessions';
import { EVENTS_QUERY_KEY } from './use-events';

async function fetchActive(): Promise<ActiveSimulation[]> {
  const res = await fetch('/api/simulator/active');
  if (!res.ok) throw new Error(`Simulator API responded with ${res.status}`);
  return res.json() as Promise<ActiveSimulation[]>;
}

async function fetchModels(): Promise<EvModel[]> {
  const res = await fetch('/api/simulator/models');
  if (!res.ok)
    throw new Error(`Simulator models API responded with ${res.status}`);
  return res.json() as Promise<EvModel[]>;
}

export const SIMULATOR_ACTIVE_QUERY_KEY = ['simulator', 'active'] as const;
export const SIMULATOR_MODELS_QUERY_KEY = ['simulator', 'models'] as const;

export function useActiveSimulations() {
  return useQuery({
    queryKey: SIMULATOR_ACTIVE_QUERY_KEY,
    queryFn: fetchActive,
    staleTime: Infinity,
    refetchInterval: REFETCH_INTERVALS.SIMULATOR,
    refetchIntervalInBackground: false,
    retry: 3,
  });
}

export function useCarModels() {
  return useQuery({
    queryKey: SIMULATOR_MODELS_QUERY_KEY,
    queryFn: fetchModels,
    staleTime: Infinity,
    retry: 3,
  });
}

export function useStartSimulation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (dto: SimulateChargingDto) => {
      const res = await fetch('/api/simulator/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dto),
      });
      if (!res.ok)
        throw new Error(`Simulator start API responded with ${res.status}`);
      return res.json();
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: SIMULATOR_ACTIVE_QUERY_KEY,
      });
      void queryClient.invalidateQueries({ queryKey: SESSIONS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: LOCATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
    },
  });
}

export function useStopSimulation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (transactionId: string) => {
      const res = await fetch(`/api/simulator/${transactionId}/stop`, {
        method: 'POST',
      });
      if (!res.ok)
        throw new Error(`Simulator stop API responded with ${res.status}`);
      return res.json();
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({
        queryKey: SIMULATOR_ACTIVE_QUERY_KEY,
      });
      void queryClient.invalidateQueries({ queryKey: SESSIONS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: LOCATIONS_QUERY_KEY });
      void queryClient.invalidateQueries({ queryKey: EVENTS_QUERY_KEY });
    },
  });
}
