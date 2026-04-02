/** Polling intervals (ms) for React Query refetchInterval. */
export const REFETCH_INTERVALS = {
  DEFAULT: 5_000,
  SIMULATOR: 3_000,
} as const;

/** Simulator dialog defaults. */
export const SIMULATION_DEFAULTS = {
  BATTERY_LEVEL: 30,
  TARGET_SOC: 85,
} as const;

/** Maximum number of recent events shown in the Event Stream panel. */
export const MAX_RECENT_EVENTS = 30;
