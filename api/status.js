import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const all = await kv.hgetall('servers');
    if (!all) return res.status(200).json({ servers: [] });

    const servers = Object.values(all).map(v => JSON.parse(v));
    return res.status(200).json({ servers });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}