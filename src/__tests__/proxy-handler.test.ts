import { describe, it, expect } from 'vitest';
import { proxyError } from '@/lib/api/proxy-handler';

describe('proxyError', () => {
  it('returns 502 with the Error message when given an Error', async () => {
    const response = proxyError(new Error('upstream timeout'), 'fallback');
    expect(response.status).toBe(502);
    const body = await response.json();
    expect(body.error).toBe('upstream timeout');
  });

  it('returns 502 with fallback message for non-Error values', async () => {
    const response = proxyError('string error', 'Failed to fetch');
    expect(response.status).toBe(502);
    const body = await response.json();
    expect(body.error).toBe('Failed to fetch');
  });

  it('returns 502 with fallback message for null', async () => {
    const response = proxyError(null, 'Something broke');
    const body = await response.json();
    expect(body.error).toBe('Something broke');
  });
});
