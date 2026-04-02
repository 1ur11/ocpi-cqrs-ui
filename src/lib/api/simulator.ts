import type {
  ActiveSimulation,
  EvModel,
  SimulateChargingDto,
  StartSimulationResponse,
} from '@/lib/types/simulator';

const SIMULATOR_BASE = process.env.SIMULATOR_URL ?? 'http://localhost:3001';

export async function fetchActiveSimulations(): Promise<ActiveSimulation[]> {
  const res = await fetch(`${SIMULATOR_BASE}/simulate/active`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Simulator API responded with ${res.status}`);
  return res.json() as Promise<ActiveSimulation[]>;
}

export async function fetchCarModels(): Promise<EvModel[]> {
  const res = await fetch(`${SIMULATOR_BASE}/simulate/models`, {
    cache: 'no-store',
  });
  if (!res.ok)
    throw new Error(`Simulator models API responded with ${res.status}`);
  return res.json() as Promise<EvModel[]>;
}

export async function startSimulation(
  dto: SimulateChargingDto,
): Promise<StartSimulationResponse> {
  const res = await fetch(`${SIMULATOR_BASE}/simulate/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dto),
  });
  if (!res.ok)
    throw new Error(`Simulator start API responded with ${res.status}`);
  return res.json() as Promise<StartSimulationResponse>;
}

export async function stopSimulation(transactionId: string): Promise<void> {
  const res = await fetch(`${SIMULATOR_BASE}/simulate/${transactionId}/stop`, {
    method: 'POST',
  });
  if (!res.ok)
    throw new Error(`Simulator stop API responded with ${res.status}`);
}
