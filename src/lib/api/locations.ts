import type { Location } from '@/lib/types/location';
import type { OcpiResponse } from '@/lib/types/session';

const API_BASE = process.env.API_URL ?? 'http://localhost:3000';

export async function fetchLocations(): Promise<Location[]> {
  const res = await fetch(`${API_BASE}/cpo/locations`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error(`Locations API responded with ${res.status}`);
  }

  const body: OcpiResponse<Location[]> = await res.json();

  if (body.status_code !== 1000) {
    throw new Error(body.status_message ?? `OCPI error ${body.status_code}`);
  }

  return body.data ?? [];
}
