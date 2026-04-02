import { describe, it, expect } from 'vitest';
import {
  REFETCH_INTERVALS,
  SIMULATION_DEFAULTS,
  MAX_RECENT_EVENTS,
} from '@/lib/constants';

describe('constants', () => {
  it('has sensible polling intervals', () => {
    expect(REFETCH_INTERVALS.DEFAULT).toBeGreaterThanOrEqual(1_000);
    expect(REFETCH_INTERVALS.SIMULATOR).toBeGreaterThanOrEqual(1_000);
    expect(REFETCH_INTERVALS.SIMULATOR).toBeLessThanOrEqual(
      REFETCH_INTERVALS.DEFAULT,
    );
  });

  it('has valid simulation defaults', () => {
    expect(SIMULATION_DEFAULTS.BATTERY_LEVEL).toBeGreaterThan(0);
    expect(SIMULATION_DEFAULTS.BATTERY_LEVEL).toBeLessThan(
      SIMULATION_DEFAULTS.TARGET_SOC,
    );
    expect(SIMULATION_DEFAULTS.TARGET_SOC).toBeLessThanOrEqual(100);
  });

  it('limits recent events to a reasonable number', () => {
    expect(MAX_RECENT_EVENTS).toBeGreaterThan(0);
    expect(MAX_RECENT_EVENTS).toBeLessThanOrEqual(100);
  });
});
