// Mirrors the backend event store response.
// Source: apps/ocpi-cqrs/src/event-store/event-store.controller.ts

export interface SessionStartedData {
  location_id: string;
  evse_uid: string;
  connector_id: string;
  auth_method: string;
  currency: string;
  token_uid?: string;
}

export interface SessionUpdatedData {
  kwh: number;
  total_cost: number;
  currency?: string;
}

export interface SessionCompletedData {
  kwh: number;
  total_cost: number;
  currency?: string;
  start_date_time: string;
  end_date_time: string;
}

export type SessionEventType =
  | 'SessionStartedEvent'
  | 'SessionUpdatedEvent'
  | 'SessionCompletedEvent';

interface StoredEventBase {
  id: number;
  aggregate_id: string;
  aggregate_type: string;
  version: number;
  created_at: string; // ISO 8601
}

export type StoredEvent =
  | (StoredEventBase & {
      event_type: 'SessionStartedEvent';
      data: SessionStartedData;
    })
  | (StoredEventBase & {
      event_type: 'SessionUpdatedEvent';
      data: SessionUpdatedData;
    })
  | (StoredEventBase & {
      event_type: 'SessionCompletedEvent';
      data: SessionCompletedData;
    });

export interface EventStoreResponse {
  total: number;
  aggregates: number;
  events: StoredEvent[];
}
