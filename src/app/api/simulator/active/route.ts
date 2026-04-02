import { NextResponse } from 'next/server';
import { fetchActiveSimulations } from '@/lib/api/simulator';
import { proxyError } from '@/lib/api/proxy-handler';

export async function GET() {
  try {
    const data = await fetchActiveSimulations();
    return NextResponse.json(data);
  } catch (err) {
    return proxyError(err, 'Failed to fetch active simulations');
  }
}
