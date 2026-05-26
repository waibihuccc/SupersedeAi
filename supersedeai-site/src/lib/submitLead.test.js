import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitLead } from './submitLead';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('submitLead', () => {
  it('posts lead data to the Netlify function', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ ok: true }),
    });

    const result = await submitLead({
      name: '王总',
      company: '设备销售公司',
      contact: '13800000000',
      workflow: '销售日报',
      website: '',
    });

    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith('/.netlify/functions/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: '王总',
        company: '设备销售公司',
        contact: '13800000000',
        workflow: '销售日报',
        website: '',
      }),
    });
  });

  it('returns a readable error when the request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Missing fields' }),
    });

    await expect(
      submitLead({
        name: '王总',
        company: '设备销售公司',
        contact: '13800000000',
        workflow: '销售日报',
        website: '',
      }),
    ).rejects.toThrow('Missing fields');
  });
});
