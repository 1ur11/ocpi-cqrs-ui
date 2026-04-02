// Mirrors the backend SessionReadModel and related types exactly.
// Source: libs/domain/src/read-models/session.read-model.ts

export const SessionStatus = {
  ACTIVE: 'ACTIVE',
  COMPLETED: 'COMPLETED',
  INVALID: 'INVALID',
  PENDING: 'PENDING',
} as const;

export type SessionStatus = (typeof SessionStatus)[keyof typeof SessionStatus];

export const AuthMethod = {
  AUTH_REQUEST: 'AUTH_REQUEST',
  COMMAND: 'COMMAND',
  WHITELIST: 'WHITELIST',
} as const;

export type AuthMethod = (typeof AuthMethod)[keyof typeof AuthMethod];

export const CdrDimensionType = {
  CURRENT: 'CURRENT',
  ENERGY: 'ENERGY',
  ENERGY_EXPORT: 'ENERGY_EXPORT',
  ENERGY_IMPORT: 'ENERGY_IMPORT',
  MAX_CURRENT: 'MAX_CURRENT',
  MIN_CURRENT: 'MIN_CURRENT',
  MAX_POWER: 'MAX_POWER',
  MIN_POWER: 'MIN_POWER',
  PARKING_TIME: 'PARKING_TIME',
  POWER: 'POWER',
  RESERVATION_TIME: 'RESERVATION_TIME',
  STATE_OF_CHARGE: 'STATE_OF_CHARGE',
  TIME: 'TIME',
} as const;

export type CdrDimensionType =
  (typeof CdrDimensionType)[keyof typeof CdrDimensionType];

export interface ChargingPeriodDimension {
  type: CdrDimensionType;
  volume: number;
}

export interface ChargingPeriod {
  start_date_time: string; // ISO 8601
  dimensions: ChargingPeriodDimension[];
}

export interface SessionReadModel {
  id: string;
  country_code: string;
  party_id: string;
  location_id: string;
  evse_uid: string;
  connector_id: string;
  token_uid: string;
  auth_method: AuthMethod;
  currency: string; // ISO 4217
  status: SessionStatus;
  start_date_time: string; // ISO 8601
  end_date_time?: string; // ISO 8601, only present when COMPLETED
  kwh: number;
  total_cost: number;
  charging_periods: ChargingPeriod[];
  last_updated: string; // ISO 8601
}

export interface OcpiResponse<T> {
  status_code: number;
  status_message?: string;
  data?: T;
  timestamp: string; // ISO 8601
}
