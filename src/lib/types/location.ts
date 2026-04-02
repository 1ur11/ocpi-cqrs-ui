// Mirrors the backend Location/Evse/Connector domain interfaces.
// Source: libs/domain/src/locations/location.interfaces.ts

export const EvseStatus = {
  AVAILABLE: 'AVAILABLE',
  CHARGING: 'CHARGING',
  BLOCKED: 'BLOCKED',
  OUT_OF_ORDER: 'OUT_OF_ORDER',
  REMOVED: 'REMOVED',
} as const;

export type EvseStatus = (typeof EvseStatus)[keyof typeof EvseStatus];

export const ConnectorType = {
  IEC_62196_T2: 'IEC_62196_T2',
  IEC_62196_T2_COMBO: 'IEC_62196_T2_COMBO',
  CHADEMO: 'CHADEMO',
  DOMESTIC_E: 'DOMESTIC_E',
} as const;

export type ConnectorType = (typeof ConnectorType)[keyof typeof ConnectorType];

export const PowerType = {
  AC_1_PHASE: 'AC_1_PHASE',
  AC_3_PHASE: 'AC_3_PHASE',
  DC: 'DC',
} as const;

export type PowerType = (typeof PowerType)[keyof typeof PowerType];

export interface Connector {
  id: string;
  standard: ConnectorType;
  format: 'SOCKET' | 'CABLE';
  power_type: PowerType;
  max_voltage: number;
  max_amperage: number;
  max_electric_power: number;
  tariff_id?: string;
  last_updated: string;
}

export interface Evse {
  uid: string;
  evse_id?: string;
  status: EvseStatus;
  connectors: Connector[];
  physical_reference?: string;
  last_updated: string;
}

export interface GeoLocation {
  latitude: string;
  longitude: string;
}

export interface Location {
  country_code: string;
  party_id: string;
  id: string;
  name: string;
  address: string;
  city: string;
  postal_code?: string;
  country: string;
  coordinates: GeoLocation;
  evses: Evse[];
  operator?: { name: string };
  time_zone: string;
  publish: boolean;
  last_updated: string;
}
