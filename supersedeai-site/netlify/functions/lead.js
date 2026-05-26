import { Resend } from 'resend';

const rateMap = new Map();
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 5;

function json(statusCode, payload) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
    body: JSON.stringify(payload),
  };
}

function clean(value) {
  return String(value ?? '').trim();
}

function parseBody(body) {
  try {
    return JSON.parse(body || '{}');
  } catch {
    return {};
  }
}

function getIp(event) {
  return (
    event.headers?.['x-nf-client-connection-ip'] ||
    event.headers?.['client-ip'] ||
    event.headers?.['x-forwarded-for'] ||
    'unknown'
  );
}

function isRateLimited(ip) {
  const now = Date.now();
  const current = rateMap.get(ip) || [];
  const recent = current.filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  recent.push(now);
  rateMap.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

export function resetRateLimit() {
  rateMap.clear();
}

function validate(raw) {
  const data = {
    name: clean(raw.name),
    company: clean(raw.company),
    contact: clean(raw.contact),
    workflow: clean(raw.workflow),
    website: clean(raw.website),
  };

  if (data.website) {
    return { ok: false, reason: 'Spam rejected' };
  }

  if (!data.name || !data.company || !data.contact || !data.workflow) {
    return { ok: false, reason: 'Missing required fields' };
  }

  return { ok: true, data };
}

function renderEmail(data) {
  return `
SupersedeAI 新预约线索

姓名：${data.name}
公司/行业：${data.company}
手机或微信：${data.contact}
想优化的流程：${data.workflow}

请尽快联系对方，确认 30 分钟 AI 流程诊断时间。
`;
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  const ip = getIp(event);
  if (isRateLimited(ip)) {
    return json(429, { error: 'Too many requests' });
  }

  const validation = validate(parseBody(event.body));
  if (!validation.ok) {
    return json(400, { error: validation.reason });
  }

  const { RESEND_API_KEY, LEAD_TO_EMAIL, LEAD_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !LEAD_TO_EMAIL || !LEAD_FROM_EMAIL) {
    return json(500, { error: 'Lead email service is not configured' });
  }

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: LEAD_FROM_EMAIL,
    to: LEAD_TO_EMAIL,
    subject: `SupersedeAI 预约线索：${validation.data.company}`,
    text: renderEmail(validation.data),
  });

  if (error) {
    return json(502, { error: 'Lead email failed' });
  }

  return json(200, { ok: true });
}
