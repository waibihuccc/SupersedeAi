export async function submitLead(values) {
  const response = await fetch('/.netlify/functions/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || '提交失败，请稍后再试。');
  }

  return payload;
}
