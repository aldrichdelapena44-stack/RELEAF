#!/usr/bin/env node
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdirSync, realpathSync } from 'node:fs';
import { createBackend, insidePath } from './server.mjs';

function argumentsFor(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 2) {
    const key = argv[index], value = argv[index + 1];
    if (!['--project', '--data-dir', '--port'].includes(key) || value === undefined || Object.hasOwn(options, key)) {
      throw new Error('Usage: node backend/start.mjs [--project PATH] [--data-dir PATH] [--port 8122]');
    }
    options[key] = value;
  }
  return options;
}

let backend;
try {
  const [major, minor] = process.versions.node.split('.').map(Number);
  if (major < 24 || (major === 24 && minor < 14)) throw new Error('Node.js 24.14 or later is required.');
  const args = argumentsFor(process.argv.slice(2));
  const project = realpathSync(resolve(args['--project'] ?? fileURLToPath(new URL('../', import.meta.url))));
  const dataDir = resolve(args['--data-dir'] ?? resolve(dirname(project), 'RELEAF-Backend-Data'));
  mkdirSync(dataDir, { recursive: true, mode: 0o700 });
  if (insidePath(project, realpathSync(dataDir))) throw new Error('Use a private data directory outside the RELEAF project.');
  const port = args['--port'] === undefined ? 8122 : Number(args['--port']);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Choose a port between 1 and 65535.');
  backend = createBackend({ dbPath: resolve(dataDir, 'releaf.sqlite'), distPath: resolve(project, 'dist'), port });
  const origin = await backend.start();
  console.log('RELEAF PHASE 6.1 - SHARED ACCOUNT BACKEND');
  console.log(`Application: ${origin}/#/home`);
  console.log(`Profile and synchronization: ${origin}/#/profile`);
  console.log(`Private database: ${resolve(dataDir, 'releaf.sqlite')}`);
  console.log('Loopback development server. Keep this window open; Ctrl+C stops this server.');
  let stopping = false;
  const stop = async () => {
    if (stopping) return;
    stopping = true;
    try { await backend.close(); process.exitCode = 0; }
    catch { process.exitCode = 1; }
  };
  process.once('SIGINT', stop); process.once('SIGTERM', stop);
} catch (error) {
  if (backend) await backend.close();
  if (error.code === 'EADDRINUSE') {
    console.error('The selected port is already in use. Stop the existing RELEAF preview in its own PowerShell window (Ctrl+C), then run this launcher again.');
    console.error('Keep port 8122 to retain access to the browser-local profiles and media already saved at that origin.');
  } else {
    console.error(`Backend stopped: ${error.message}`);
  }
  process.exitCode = 1;
}
