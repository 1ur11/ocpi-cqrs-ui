import { describe, it, expect } from 'vitest';
import type { StoredEvent } from '@/lib/types/event';

describe('StoredEvent discriminated union', () => {
  it('narrows SessionStartedEvent data correctly', () => {
    const event: StoredEvent = {
      id: 1,
      aggregate_id: 'abc-123',
      aggregate_type: 'Session',
      event_type: 'SessionStartedEvent',
      version: 1,
      data: {
        location_id: 'LOC-NL-AMS-001',
        evse_uid: 'NL-TNM-EAMS001-1',
        connector_id: '1',
        auth_method: 'WHITELIST',
        currency: 'EUR',
      },
      created_at: '2026-04-01T10:00:00Z',
    };

    if (event.event_type === 'SessionStartedEvent') {
      expect(event.data.location_id).toBe('LOC-NL-AMS-001');
      expect(event.data.auth_method).toBe('WHITELIST');
    }
  });

  it('narrows SessionUpdatedEvent data correctly', () => {
    const event: StoredEvent = {
      id: 2,
      aggregate_id: 'abc-123',
      aggregate_type: 'Session',
      event_type: 'SessionUpdatedEvent',
      version: 2,
      data: { kwh: 15.5, total_cost: 5.43 },
      created_at: '2026-04-01T10:05:00Z',
    };

    if (event.event_type === 'SessionUpdatedEvent') {
      expect(event.data.kwh).toBe(15.5);
      expect(event.data.total_cost).toBe(5.43);
    }
  });

  it('narrows SessionCompletedEvent data correctly', () => {
    const event: StoredEvent = {
      id: 3,
      aggregate_id: 'abc-123',
      aggregate_type: 'Session',
      event_type: 'SessionCompletedEvent',
      version: 3,
      data: {
        kwh: 42.0,
        total_cost: 14.7,
        start_date_time: '2026-04-01T10:00:00Z',
        end_date_time: '2026-04-01T11:30:00Z',
      },
      created_at: '2026-04-01T11:30:00Z',
    };

    if (event.event_type === 'SessionCompletedEvent') {
      expect(event.data.kwh).toBe(42.0);
      expect(event.data.start_date_time).toBeDefined();
      expect(event.data.end_date_time).toBeDefined();
    }
  });
});
