import { del, get, list, put } from '@vercel/blob';

const PREFIX = 'cybershield-comments/';
const MAX_COMMENTS = 200;

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');

  try {
    if (request.method === 'GET') {
      const { blobs } = await list({ prefix: PREFIX, limit: MAX_COMMENTS });
      const comments = await Promise.all(blobs.map(async blob => {
        const result = await get(blob.pathname, { access: 'private' });
        if (!result?.stream) return null;
        const body = await new Response(result.stream).text();
        return JSON.parse(body);
      }));
      return response.status(200).json(comments.filter(Boolean).sort((a, b) => b.createdAt - a.createdAt));
    }

    if (request.method === 'POST') {
      const name = typeof request.body?.name === 'string' ? request.body.name.trim().slice(0, 60) : '';
      const message = typeof request.body?.message === 'string' ? request.body.message.trim().slice(0, 1000) : '';
      if (!name || !message) return response.status(400).json({ error: 'Name and comment are required.' });

      const comment = {
        id: crypto.randomUUID(),
        name,
        message,
        date: new Date().toLocaleDateString('en-PH'),
        createdAt: Date.now(),
      };
      await put(`${PREFIX}${comment.id}.json`, JSON.stringify(comment), {
        access: 'private',
        contentType: 'application/json',
        addRandomSuffix: false,
      });
      return response.status(201).json(comment);
    }

    if (request.method === 'DELETE') {
      const id = typeof request.query?.id === 'string' ? request.query.id : '';
      if (!/^[\da-f-]{36}$/i.test(id)) return response.status(400).json({ error: 'A valid message ID is required.' });
      await del(`${PREFIX}${id}.json`);
      return response.status(200).json({ ok: true });
    }

    response.setHeader('Allow', 'GET, POST, DELETE');
    return response.status(405).json({ error: 'Method not allowed.' });
  } catch (error) {
    console.error('Comments API error:', error);
    return response.status(503).json({ error: 'Shared messages are unavailable. Please try again later.' });
  }
}
