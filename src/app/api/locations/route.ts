import { NextResponse } from 'next/server';
import { fetchLocations } from '@/lib/api/locations';
import { proxyError } from '@/lib/api/proxy-handler';

export async function GET() {
  try {
    const locations = await fetchLocations();
    return NextResponse.json(locations);
  } catch (err) {
    return proxyError(err, 'Failed to fetch locations');
  }
}
