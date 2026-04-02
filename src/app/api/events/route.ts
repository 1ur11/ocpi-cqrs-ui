import { NextResponse } from 'next/server';
import { fetchEvents } from '@/lib/api/events';
import { proxyError } from '@/lib/api/proxy-handler';

export async function GET() {
  try {
    const data = await fetchEvents();
    return NextResponse.json(data);
  } catch (err) {
    return proxyError(err, 'Failed to fetch events');
  }
}
