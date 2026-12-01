import { save } from './_store.js';

const FLOWS = ['webook', 'subscribe', 'compare'];
const MADE = { khalid: 'webook', ammar: 'subscribe', abdulelah: 'compare' };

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
  const { expert, flow, ratings } = body || {};
  if (!MADE[expert] || !FLOWS.includes(flow) || MADE[expert] === flow) return res.status(400).send('This expert cannot evaluate this flow.');
  if (!Array.isArray(ratings) || ratings.length !== 10 || ratings.some(r => !(r && r.rating >= 1 && r.rating <= 5))) return res.status(400).send('All 10 heuristics need a rating from 1 to 5.');
  const record = { ...body, receivedAt: new Date().toISOString() };
  try {
    await save(`responses/${flow}/${expert}-${Date.now()}.json`, JSON.stringify(record, null, 2));
    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).send('Saving failed: ' + (e && e.message ? e.message : 'unknown error'));
  }
}
