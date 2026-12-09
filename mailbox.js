import crypto from 'node:crypto';
import { mailtm, sendError } from './_mailtm.js';
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const data = await mailtm('/domains?page=1');
    const domains = (data['hydra:member'] || []).filter(d => d.isActive && d.isPrivate === false);
    if (!domains.length) return res.status(503).json({ error: 'No public email domains are currently available. Try again later.' });
    const requested = String(req.body?.domain || '');
    const domain = domains.find(d => d.domain === requested)?.domain || domains[0].domain;
    const address = `sanawar${crypto.randomBytes(5).toString('hex')}@${domain}`;
    const password = crypto.randomBytes(24).toString('base64url');
    await mailtm('/accounts', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address, password })
    });
    const auth = await mailtm('/token', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ address, password })
    });
    // Token belongs only to the newly-created disposable mailbox. Browser stores it locally.
    res.status(200).json({ address, token: auth.token, expiresInHours: 24, pollInterval: 10000 });
  } catch (err) { sendError(res, err); }
}