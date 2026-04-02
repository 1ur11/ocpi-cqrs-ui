import type { EventStoreResponse } from '@/lib/types/event';

const API_BASE = process.env.API_URL ?? 'http://localhost:3000';

export async function fetchEvents(): Promise<EventStoreResponse> {
  const res = await fetch(`${API_BASE}/event-store/events`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error(`Event store API responded with ${res.status}`);
  }

  return res.json() as Promise<EventStoreResponse>;
}
