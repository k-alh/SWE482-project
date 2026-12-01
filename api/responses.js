import { readAll } from './_store.js';

export default async function handler(req, res) {
  if (!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)) {
    return res.status(503).send('Storage is not connected yet (no Blob store linked to this project).');
  }
  try {
    const isUser = String((req.query && req.query.type) || '') === 'user';
    const records = await readAll(isUser ? 'user-responses/' : 'responses/');
    records.sort((a, b) => String(a.submittedAt).localeCompare(String(b.submittedAt)));
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(records);
  } catch (e) {
    return res.status(500).send('Reading failed: ' + (e && e.message ? e.message : 'unknown error'));
  }
}
