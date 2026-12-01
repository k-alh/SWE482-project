import { put, list, get } from '@vercel/blob';

// Vercel Blob stores are created as either private or public.
// Try private first (recommended), then fall back to public.
const MODES = process.env.BLOB_ACCESS ? [process.env.BLOB_ACCESS] : ['private', 'public'];

export async function save(pathname, text) {
  let last;
  for (const access of MODES) {
    try {
      return await put(pathname, text, { access, contentType: 'application/json', addRandomSuffix: true });
    } catch (e) { last = e; }
  }
  throw last;
}

async function readOne(pathname) {
  for (const access of MODES) {
    try {
      const r = await get(pathname, { access, useCache: false });
      if (r && r.statusCode === 200 && r.stream) return JSON.parse(await new Response(r.stream).text());
    } catch (e) { /* try the next access mode */ }
  }
  return null;
}

export async function readAll(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const out = await Promise.all(blobs.map(b => readOne(b.pathname)));
  return out.filter(Boolean);
}
