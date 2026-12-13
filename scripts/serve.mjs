import {createServer} from 'node:http';
import {readFile, stat, realpath} from 'node:fs/promises';
import {resolve, sep, extname} from 'node:path';
import {fileURLToPath} from 'node:url';

// Development tooling. Production hosting serves dist directly.
const root = await realpath(fileURLToPath(new URL('../dist/', import.meta.url)));
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== '--port')) {
  console.error('Usage: npm run dev -- --port 3000');
  process.exit(1);
}
const port = args.length ? Number(args[1]) : 3000;
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  console.error('Port must be an integer between 0 and 65535.');
  process.exit(1);
}
const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8'
};
const withinRoot = path => path.startsWith(root + sep);
const server = createServer(async (request, response) => {
  const fail = (status, message) => {
    response.writeHead(status, {'Content-Type': 'text/plain; charset=utf-8'});
    response.end(request.method === 'HEAD' ? undefined : message);
  };
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.setHeader('Allow', 'GET, HEAD');
    return fail(405, 'Method not allowed');
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    return fail(400, 'Invalid URL');
  }
  if (pathname.includes('\0')) return fail(400, 'Invalid URL');
  const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
  if (!withinRoot(file)) return fail(403, 'Forbidden');
  try {
    const resolved = await realpath(file);
    if (!withinRoot(resolved)) return fail(403, 'Forbidden');
    const info = await stat(resolved);
    if (!info.isFile()) return fail(404, 'File not found');
    const data = request.method === 'HEAD' ? null : await readFile(resolved);
    response.writeHead(200, {
      'Content-Type': types[extname(resolved)] || 'application/octet-stream',
      'Content-Length': info.size,
      'Cache-Control': 'no-store'
    });
    response.end(data);
  } catch (error) {
    fail(error.code === 'ENOENT' || error.code === 'ENOTDIR' ? 404 : 500, 'File unavailable');
  }
});
server.on('error', error => {
  console.error(error.code === 'EADDRINUSE'
    ? 'Port is busy. Try npm run dev -- --port 3001'
    : error.message);
  process.exit(1);
});
server.listen(port, '127.0.0.1', () => {
  console.log('Aditya Drive is ready at http://127.0.0.1:' + server.address().port + '/');
  console.log('Press Ctrl+C to stop.');
});
