// Mirrors the backend simulator service types.
// Source: apps/ocpp-simulator/src/simulator/

export interface ActiveSimulation {
  transaction_id: string;
  car_model: string;
  current_kwh: number;
  current_soc_pct: number;
  target_soc: number;
}

export interface EvModel {
  model: string;
  battery_kwh: number;
  max_ac_kw: number;
  max_dc_kw: number;
}

export interface SimulateChargingDto {
  country_code: string;
  party_id: string;
  location_id: string;
  evse_uid: string;
  connector_id: string;
  token_uid?: string;
  auth_method?: string;
  car_model?: string;
  battery_level?: number;
  target_soc?: number;
  charging_speed_kw?: number;
  connector_power_kw?: number;
  tariff_price_per_kwh?: number;
  tick_interval_ms?: number;
  simulated_minutes_per_tick?: number;
}

export interface CarData {
  model: string;
  battery_kwh: number;
  current_soc: number;
  target_soc: number;
  max_charging_kw: number;
  token_uid: string;
}

export interface StartSimulationResponse {
  message: string;
  transaction_id: string;
  car: CarData;
  energy_needed_kwh: number;
}
