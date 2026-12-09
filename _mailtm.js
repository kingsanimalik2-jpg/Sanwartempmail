export const API = 'https://api.mail.tm';

export async function mailtm(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { Accept: 'application/json', ...(options.headers || {}) },
    signal: AbortSignal.timeout(12000)
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data['hydra:description'] || data.detail || data.message || `Mail provider returned ${response.status}`);
    err.status = response.status;
    throw err;
  }
  return data;
}
export function sendError(res, err) {
  const status = [400,401,403,404,429].includes(err.status) ? err.status : 502;
  res.status(status).json({ error: err.message || 'Email provider is temporarily unavailable.' });
}
export function bearer(req) {
  const value = req.headers.authorization || '';
  return value.startsWith('Bearer ') ? value.slice(7) : '';
}
