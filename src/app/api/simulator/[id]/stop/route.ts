import { NextResponse } from 'next/server';
import { stopSimulation } from '@/lib/api/simulator';
import { proxyError } from '@/lib/api/proxy-handler';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await stopSimulation(id);
    return NextResponse.json({ message: `Simulation ${id} stopped` });
  } catch (err) {
    return proxyError(err, 'Failed to stop simulation');
  }
}
