import http from 'node:http';
import { createReadStream, realpathSync, statSync, existsSync } from 'node:fs';
import { realpath, stat } from 'node:fs/promises';
import { resolve, relative, isAbsolute, extname, dirname, basename } from 'node:path';
import { createStore } from './store.mjs';
import { ApiError, invalid } from './errors.mjs';
import { validateCredentials, validateOperations, exactObject } from './validation.mjs';
import { hashPassword, verifyPassword, randomToken, tokenHash, constantEqual, RateLimiter } from './auth.mjs';

export const BACKEND_VERSION = '6.1.0';
const COOKIE_NAME = 'releaf_session';
const BODY_LIMIT = 65536;
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.txt': 'text/plain; charset=utf-8'
};

export function insidePath(root, path) {
  const rel = relative(root, path);
  return rel !== '..' && !rel.startsWith('../') && !rel.startsWith('..\\') && !isAbsolute(rel);
}

function physicalPathForNewFile(path) {
  let current = resolve(path);
  const tail = [];
  while (!existsSync(current)) {
    tail.unshift(basename(current));
    const parent = dirname(current);
    if (parent === current) throw new Error('Database parent path cannot be resolved.');
    current = parent;
  }
  return resolve(realpathSync(current), ...tail);
}

function cookieToken(request) {
  const matches = String(request.headers.cookie ?? '').split(';').map(part => part.trim())
    .filter(part => part.startsWith(`${COOKIE_NAME}=`));
  if (matches.length !== 1) return null;
  const token = matches[0].slice(COOKIE_NAME.length + 1);
  return /^[A-Za-z0-9_-]{43}$/.test(token) ? token : null;
}

function readJSON(request) {
  const contentType = String(request.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase();
  if (contentType !== 'application/json') throw new ApiError(415, 'JSON_REQUIRED', 'Send application/json.');
  const declared = request.headers['content-length'];
  if (declared && Number(declared) > BODY_LIMIT) {
    request.resume(); throw new ApiError(413, 'BODY_TOO_LARGE', 'Request body is too large.');
  }
  return new Promise((resolveBody, reject) => {
    let size = 0, chunks = [], finished = false;
    const cleanup = () => {
      clearTimeout(timer);
      request.off('data', data); request.off('end', end); request.off('error', error); request.off('aborted', aborted);
    };
    const stop = problem => {
      if (finished) return;
      finished = true; cleanup(); chunks = []; request.resume(); reject(problem);
    };
    const error = () => stop(new ApiError(400, 'INVALID_BODY', 'Request body could not be read.'));
    const aborted = () => stop(new ApiError(400, 'INVALID_BODY', 'Request was interrupted.'));
    const data = chunk => {
      size += chunk.length;
      if (size > BODY_LIMIT) stop(new ApiError(413, 'BODY_TOO_LARGE', 'Request body is too large.'));
      else chunks.push(chunk);
    };
    const end = () => {
      if (finished) return;
      finished = true; cleanup();
      try { resolveBody(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch { reject(invalid('Request body is not valid JSON.')); }
      chunks = [];
    };
    const timer = setTimeout(() => stop(new ApiError(408, 'BODY_TIMEOUT', 'Request body timed out.')), 8000);
    timer.unref();
    request.on('data', data); request.on('end', end); request.on('error', error); request.on('aborted', aborted);
  });
}

export function createBackend({ dbPath, distPath, port = 8122, host = '127.0.0.1', origin: configuredOrigin, now = Date.now } = {}) {
  if (host !== '127.0.0.1') throw new Error('This development launcher binds only to 127.0.0.1. HTTPS deployment is a separate configuration milestone.');
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('Invalid backend port.');
  const root = realpathSync(resolve(distPath));
  if (!statSync(resolve(root, 'index.html')).isFile()) throw new Error('Build production dist before starting the backend.');
  if (dbPath !== ':memory:' && insidePath(root, physicalPathForNewFile(dbPath))) throw new Error('The private database must be outside public dist.');
  if (configuredOrigin && configuredOrigin !== `http://${host}:${port}`) throw new Error('Origin must exactly match the configured loopback listener.');
  const store = createStore({ dbPath, now });
  const authByIP = new RateLimiter({ now, limit: 60 });
  const authByName = new RateLimiter({ now, limit: 20 });
  const apiByIP = new RateLimiter({ now, limit: 1200, windowMs: 60000 });
  let origin = configuredOrigin ?? '', closed = false;

  function json(response, status, data) {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store, private', Pragma: 'no-cache' });
    response.end(JSON.stringify(data));
  }
  function sessionFor(request) {
    const token = cookieToken(request);
    return token ? store.getSession(tokenHash(token)) : null;
  }
  function requireSession(request) {
    const session = sessionFor(request);
    if (!session) throw new ApiError(401, 'AUTH_REQUIRED', 'Sign in to your shared account.');
    return session;
  }
  function requireCsrf(request, session) {
    if (!constantEqual(request.headers['x-csrf-token'], session.csrfToken)) {
      throw new ApiError(403, 'CSRF_REQUIRED', 'Refresh your shared account session and try again.');
    }
  }
  function requireIdentity(request, session) {
    if (typeof request.headers['x-releaf-user'] !== 'string' || typeof request.headers['x-releaf-instance'] !== 'string') {
      throw new ApiError(400, 'IDENTITY_REQUIRED', 'The synchronization identity is required.');
    }
    if (!constantEqual(request.headers['x-releaf-user'], session.user.id)) {
      throw new ApiError(409, 'ACCOUNT_CHANGED', 'The signed-in shared account changed. Reconnect the correct account.');
    }
    if (!constantEqual(request.headers['x-releaf-instance'], store.serverInstanceId)) {
      throw new ApiError(409, 'INSTANCE_CHANGED', 'The shared database changed. Review the connection before synchronizing.');
    }
    const supplied = request.headers['x-releaf-min-cursor'];
    if (typeof supplied !== 'string' || !/^(0|[1-9][0-9]*)$/.test(supplied) || !Number.isSafeInteger(Number(supplied))) {
      throw new ApiError(400, 'CURSOR_REQUIRED', 'The device synchronization cursor is required.');
    }
    const minimumCursor = Number(supplied);
    const currentCursor = store.getUserCursor(session.user.id);
    if (!Number.isSafeInteger(currentCursor)) throw new ApiError(401, 'AUTH_REQUIRED', 'Sign in to your shared account.');
    if (currentCursor < minimumCursor) {
      throw new ApiError(409, 'SERVER_ROLLED_BACK', 'The shared database is older than this device. Review the database restore before synchronizing.');
    }
    return minimumCursor;
  }
  function setSession(request, response, user) {
    const previous = cookieToken(request);
    if (previous) store.deleteSession(tokenHash(previous));
    const token = randomToken(), csrfToken = randomToken();
    store.createSession(user.id, tokenHash(token), csrfToken);
    response.setHeader('Set-Cookie', `${COOKIE_NAME}=${token}; HttpOnly; SameSite=Strict; Path=/api/v1; Max-Age=43200`);
    return { user: { id: user.id, username: user.username }, csrfToken, serverInstanceId: store.serverInstanceId };
  }

  async function api(request, response, pathname) {
    apiByIP.take(request.socket.remoteAddress ?? 'local');
    response.setHeader('Cache-Control', 'no-store, private');
    response.setHeader('Pragma', 'no-cache');
    if (request.headers.origin && request.headers.origin !== origin) throw new ApiError(403, 'ORIGIN_REJECTED', 'This origin is not allowed.');
    if (request.headers['sec-fetch-site'] === 'cross-site') throw new ApiError(403, 'ORIGIN_REJECTED', 'Cross-site account requests are not allowed.');
    if (request.method === 'POST' && request.headers.origin !== origin) throw new ApiError(403, 'ORIGIN_REQUIRED', 'Use the shared account from this application origin.');
    if (request.method === 'GET' && pathname === '/api/v1/health') {
      json(response, 200, { service: 'releaf-backend', version: BACKEND_VERSION, schemaVersion: 1, serverInstanceId: store.serverInstanceId }); return;
    }
    if (request.method === 'GET' && pathname === '/api/v1/auth/session') {
      const session = sessionFor(request);
      json(response, 200, { user: session?.user ?? null, csrfToken: session?.csrfToken ?? null, serverInstanceId: store.serverInstanceId }); return;
    }
    if (request.method === 'POST' && (pathname === '/api/v1/auth/register' || pathname === '/api/v1/auth/login')) {
      authByIP.take(request.socket.remoteAddress ?? 'local');
      const { username, password } = validateCredentials(await readJSON(request));
      authByName.take(username);
      if (pathname.endsWith('/register')) {
        // Run the password KDF before checking username availability to reduce timing disclosure.
        const passwordRecord = await hashPassword(password);
        const user = store.createUser(username, passwordRecord);
        json(response, 201, setSession(request, response, user)); return;
      }
      const user = store.getUserByUsername(username);
      if (!await verifyPassword(password, user?.password_record)) throw new ApiError(401, 'INVALID_CREDENTIALS', 'Incorrect username or password.');
      json(response, 200, setSession(request, response, user)); return;
    }
    if (request.method === 'POST' && pathname === '/api/v1/auth/logout') {
      const session = requireSession(request); requireCsrf(request, session);
      exactObject(await readJSON(request), []);
      store.deleteSession(tokenHash(cookieToken(request)));
      response.setHeader('Set-Cookie', `${COOKIE_NAME}=; HttpOnly; SameSite=Strict; Path=/api/v1; Max-Age=0`);
      json(response, 200, { ok: true }); return;
    }
    if (pathname === '/api/v1/sync' && request.method === 'GET') {
      const session = requireSession(request);
      const minimumCursor = requireIdentity(request, session);
      json(response, 200, store.snapshot(session.user, minimumCursor)); return;
    }
    if (pathname === '/api/v1/sync' && request.method === 'POST') {
      const session = requireSession(request); requireCsrf(request, session);
      requireIdentity(request, session);
      const operations = validateOperations(await readJSON(request));
      // Recheck expiry after receiving the body, immediately before the synchronous transaction.
      const current = requireSession(request);
      const minimumCursor = requireIdentity(request, current);
      if (current.user.id !== session.user.id) throw new ApiError(401, 'SESSION_CHANGED', 'The shared account session changed.');
      json(response, 200, store.applyOperations(current.user, operations, minimumCursor)); return;
    }
    throw new ApiError(request.method === 'OPTIONS' ? 405 : 404, 'NOT_FOUND', 'API endpoint not found.');
  }

  async function staticFile(request, response, url) {
    if (!['GET', 'HEAD'].includes(request.method)) throw new ApiError(405, 'METHOD_NOT_ALLOWED', 'Method not allowed.');
    let pathname;
    try { pathname = decodeURIComponent(url.pathname); } catch { throw invalid('Invalid URL.'); }
    if (pathname === '/') pathname = '/index.html';
    if (pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').some(part => part.startsWith('.'))) throw new ApiError(403, 'FORBIDDEN', 'Path is not public.');
    if (!Object.hasOwn(mime, extname(pathname).toLowerCase())) throw new ApiError(404, 'NOT_FOUND', 'File not found.');
    const target = resolve(root, `.${pathname}`);
    if (!insidePath(root, target)) throw new ApiError(403, 'FORBIDDEN', 'Path is not public.');
    let actual, info;
    try { actual = await realpath(target); info = await stat(actual); }
    catch { throw new ApiError(404, 'NOT_FOUND', 'File not found.'); }
    if (!insidePath(root, actual) || !info.isFile()) throw new ApiError(403, 'FORBIDDEN', 'Path is not public.');
    response.setHeader('Content-Type', mime[extname(actual).toLowerCase()] ?? 'application/octet-stream');
    response.setHeader('Content-Length', info.size);
    response.setHeader('Cache-Control', /[.-][a-f0-9]{8,}\.(js|css)$/i.test(pathname) ? 'public, max-age=31536000, immutable' : 'no-cache');
    if (pathname === '/service-worker.js') response.setHeader('Service-Worker-Allowed', '/');
    if (request.method === 'HEAD') { response.end(); return; }
    const stream = createReadStream(actual);
    stream.on('error', () => response.destroy());
    response.on('close', () => stream.destroy());
    stream.pipe(response);
  }

  const server = http.createServer(async (request, response) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Referrer-Policy', 'no-referrer');
    response.setHeader('X-Frame-Options', 'DENY');
    response.setHeader('Permissions-Policy', 'camera=(self), microphone=(self), geolocation=()');
    try {
      if (!origin || request.headers.host !== new URL(origin).host) throw new ApiError(403, 'HOST_REJECTED', 'Host is not allowed.');
      if (typeof request.url !== 'string' || !request.url.startsWith('/') || request.url.startsWith('//')) throw invalid('Invalid URL.');
      const url = new URL(request.url, origin);
      if (url.pathname.startsWith('/api/')) await api(request, response, url.pathname);
      else await staticFile(request, response, url);
    } catch (error) {
      if (response.headersSent || response.destroyed) return;
      const known = error instanceof ApiError;
      const status = known ? error.status : 500;
      if (status === 429) response.setHeader('Retry-After', '900');
      json(response, status, { error: { code: known ? error.code : 'INTERNAL_ERROR', message: known ? error.message : 'The server could not complete the request.' } });
    }
  });
  server.requestTimeout = 15000;
  server.headersTimeout = 10000;
  server.keepAliveTimeout = 5000;
  server.maxHeadersCount = 50;

  return {
    server, store,
    get origin() { return origin; },
    async start() {
      if (closed) throw new Error('Backend is closed.');
      if (server.listening) return origin;
      await new Promise((resolveStart, reject) => {
        const failed = error => { server.off('listening', ready); reject(error); };
        const ready = () => { server.off('error', failed); resolveStart(); };
        server.once('error', failed); server.once('listening', ready); server.listen(port, host);
      });
      origin = `http://${host}:${server.address().port}`;
      return origin;
    },
    async close() {
      if (closed) return;
      closed = true;
      if (server.listening) {
        await new Promise(resolveClose => { server.close(resolveClose); server.closeAllConnections(); });
      }
      store.close();
    }
  };
}
