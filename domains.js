import { mailtm, sendError } from './_mailtm.js';
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const data = await mailtm('/domains?page=1');
    const domains = (data['hydra:member'] || []).filter(d => d.isActive && d.isPrivate === false).map(d => d.domain);
    res.status(200).json({ domains });
  } catch (err) { sendError(res, err); }
}