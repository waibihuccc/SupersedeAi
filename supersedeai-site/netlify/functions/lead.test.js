import { beforeEach, describe, expect, it, vi } from 'vitest';
import { handler, resetRateLimit } from './lead';

vi.mock('resend', () => {
  return {
    Resend: vi.fn().mockImplementation(() => ({
      emails: {
        send: vi.fn().mockResolvedValue({ data: { id: 'email_123' }, error: null }),
      },
    })),
  };
});

beforeEach(() => {
  resetRateLimit();
  process.env.RESEND_API_KEY = 'test-key';
  process.env.LEAD_TO_EMAIL = 'founder@example.com';
  process.env.LEAD_FROM_EMAIL = 'SupersedeAI <leads@example.com>';
});

describe('lead function', () => {
  it('rejects non-POST requests', async () => {
    const response = await handler({ httpMethod: 'GET' });
    expect(response.statusCode).toBe(405);
  });

  it('rejects missing required fields', async () => {
    const response = await handler({
      httpMethod: 'POST',
      headers: {},
      body: JSON.stringify({ name: '', company: '', contact: '', workflow: '', website: '' }),
    });

    expect(response.statusCode).toBe(400);
    expect(JSON.parse(response.body).error).toBe('Missing required fields');
  });

  it('accepts a valid lead', async () => {
    const response = await handler({
      httpMethod: 'POST',
      headers: { 'client-ip': '127.0.0.1' },
      body: JSON.stringify({
        name: '王总',
        company: '设备销售公司',
        contact: '13800000000',
        workflow: '销售日报',
        website: '',
      }),
    });

    expect(response.statusCode).toBe(200);
    expect(JSON.parse(response.body)).toEqual({ ok: true });
  });
});
