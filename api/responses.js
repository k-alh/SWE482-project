import { readAll } from './_store.js';

export default async function handler(req, res) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(503).send('Storage is not connected yet (no Blob store linked to this project).');
  }
  try {
    const records = await readAll('responses/');
    records.sort((a, b) => String(a.submittedAt).localeCompare(String(b.submittedAt)));
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json(records);
  } catch (e) {
    return res.status(500).send('Reading failed: ' + (e && e.message ? e.message : 'unknown error'));
  }
}
