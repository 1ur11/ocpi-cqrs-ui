import { NextResponse } from 'next/server';
import { fetchCarModels } from '@/lib/api/simulator';
import { proxyError } from '@/lib/api/proxy-handler';

export async function GET() {
  try {
    const data = await fetchCarModels();
    return NextResponse.json(data);
  } catch (err) {
    return proxyError(err, 'Failed to fetch car models');
  }
}
