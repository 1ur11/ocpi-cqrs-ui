import { NextResponse } from 'next/server';
import { startSimulation } from '@/lib/api/simulator';
import { proxyError } from '@/lib/api/proxy-handler';
import type { SimulateChargingDto } from '@/lib/types/simulator';

export async function POST(request: Request) {
  try {
    const dto: SimulateChargingDto = await request.json();
    const data = await startSimulation(dto);
    return NextResponse.json(data);
  } catch (err) {
    return proxyError(err, 'Failed to start simulation');
  }
}
