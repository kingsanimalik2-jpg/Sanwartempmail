import { mailtm, sendError, bearer } from './_mailtm.js';
export default async function handler(req, res) {
  const token = bearer(req);
  if (!token) return res.status(401).json({ error: 'Mailbox token missing. Generate a new email address.' });
  try {
    if (req.method === 'GET') {
      const messageId = String(req.query.id || '');
      if (messageId) {
        const m = await mailtm(`/messages/${encodeURIComponent(messageId)}`, { headers: { Authorization: `Bearer ${token}` } });
        return res.status(200).json({
          id:m.id, from:m.from?.address || 'Unknown sender', fromName:m.from?.name || '',
          to:(m.to||[]).map(x=>x.address), subject:m.subject || '(No subject)',
          intro:m.intro || '', text:m.text || '', html:Array.isArray(m.html)?m.html:[],
          createdAt:m.createdAt, seen:Boolean(m.seen), hasAttachments:Boolean(m.hasAttachments)
        });
      }
      const data = await mailtm('/messages?page=1', { headers: { Authorization: `Bearer ${token}` } });
      const messages = (data['hydra:member'] || []).map(m => ({
        id:m.id, from:m.from?.address || 'Unknown sender', fromName:m.from?.name || '',
        subject:m.subject || '(No subject)', intro:m.intro || '', createdAt:m.createdAt,
        seen:Boolean(m.seen), hasAttachments:Boolean(m.hasAttachments)
      }));
      return res.status(200).json({ messages });
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) { sendError(res, err); }
}