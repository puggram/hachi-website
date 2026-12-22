import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { appendFile, mkdir, readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const leadFile = resolve(process.env.HACHI_LEAD_FILE || resolve(root, '.data/leads.jsonl'));
const host = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const contentTypes = {
  '/': 'text/html; charset=utf-8',
  '/index.html': 'text/html; charset=utf-8',
  '/styles.css': 'text/css; charset=utf-8',
  '/site.js': 'text/javascript; charset=utf-8',
};
const imageTypes = { png: 'image/png', webp: 'image/webp' };
const productIds = new Set([
  '', 'taro', 'blueberry', 'avocado', 'durian', 'bean', 'original-peas',
  'spicy-peas', 'crab-peas', 'coconut-biscuit', 'matcha-wafer', 'milk-wafer',
]);

function respond(response, status, contentType, body) {
  response.writeHead(status, {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': status === 200 && contentType.startsWith('image/') ? 'public, max-age=86400' : 'no-store',
  });
  response.end(body);
}

function json(response, status, payload) {
  respond(response, status, 'application/json; charset=utf-8', JSON.stringify(payload));
}

async function handleLead(request, response) {
  if (request.method !== 'POST') return json(response, 405, { error: 'Method not allowed' });
  if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] || '')
    || request.headers['sec-fetch-site'] === 'cross-site') {
    return json(response, 415, { error: 'Unsupported request' });
  }

  const chunks = [];
  let received = 0;
  for await (const chunk of request) {
    received += chunk.length;
    if (received > 16384) return json(response, 413, { error: 'Request too large' });
    chunks.push(chunk);
  }

  let values;
  try {
    values = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return json(response, 400, { error: 'Invalid JSON' });
  }
  if (!values || typeof values !== 'object' || Array.isArray(values)) {
    return json(response, 400, { error: 'Invalid inquiry' });
  }

  const fields = { name: 100, email: 254, business: 140, location: 140, product: 40, message: 1500 };
  const lead = {};
  for (const [field, max] of Object.entries(fields)) {
    const value = values[field] ?? '';
    if (typeof value !== 'string' || value.length > max) {
      return json(response, 400, { error: 'Invalid inquiry' });
    }
    lead[field] = value.trim();
  }
  const { type, language } = values;
  if (!['find', 'stock'].includes(type) || !['en', 'km'].includes(language)
    || !lead.name || !lead.location || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)
    || !productIds.has(lead.product) || (type === 'stock' && !lead.business)) {
    return json(response, 400, { error: 'Check the required fields' });
  }

  const id = randomUUID();
  await mkdir(dirname(leadFile), { recursive: true, mode: 0o700 });
  await appendFile(leadFile, JSON.stringify({
    id, receivedAt: new Date().toISOString(), type, language, ...lead,
  }) + '\n', { mode: 0o600 });
  return json(response, 201, { id });
}

createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    if (path === '/api/leads') return await handleLead(request, response);
    if (!['GET', 'HEAD'].includes(request.method)) return json(response, 405, { error: 'Method not allowed' });
    const extension = path.match(/^\/assets\/[a-z0-9-]+\.(png|webp)$/)?.[1];
    const contentType = Object.hasOwn(contentTypes, path) ? contentTypes[path] : imageTypes[extension];
    if (!contentType) return json(response, 404, { error: 'Page not found' });
    const file = path === '/' ? 'index.html' : path.slice(1);
    const data = await readFile(resolve(root, file));
    return respond(response, 200, contentType, request.method === 'HEAD' ? undefined : data);
  } catch (error) {
    if (error.code === 'ENOENT') return json(response, 404, { error: 'Page not found' });
    console.error('Hachi request failed:', error.code || error.name);
    if (!response.headersSent) json(response, 500, { error: 'Server error' });
  }
}).listen(port, host, () => {
  console.log(`Hachi is running at http://${host}:${port}`);
});
