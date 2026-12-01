import { save } from './_store.js';

const FLOWS = ['webook', 'subscribe', 'compare'];

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).send('Use POST');
  }
  if (!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)) {
    return res.status(503).send('Storage is not connected yet (no Blob store linked to this project).');
  }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { return res.status(400).send('Invalid JSON'); } }
  const b = body || {};
  if (!/^P-[A-Z0-9]{2,8}$/.test(String(b.participant || ''))) return res.status(400).send('Missing participant id.');
  if (!Array.isArray(b.tasks) || b.tasks.length !== 3 || b.tasks.some(t => !t || !FLOWS.includes(t.flow) || !(t.seq >= 1 && t.seq <= 7))) return res.status(400).send('All three tasks need a 1–7 ease rating.');
  if (!Array.isArray(b.sus) || b.sus.length !== 10 || b.sus.some(v => !(v >= 1 && v <= 5))) return res.status(400).send('All 10 questionnaire statements need a rating.');
  const record = { ...b, type: 'user', receivedAt: new Date().toISOString() };
  try {
    await save(`user-responses/${b.participant}-${Date.now()}.json`, JSON.stringify(record, null, 2));
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).send('Saving failed: ' + (e && e.message ? e.message : 'unknown error'));
  }
}
