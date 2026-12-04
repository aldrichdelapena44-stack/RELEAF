#!/usr/bin/env node
import { DatabaseSync, backup } from 'node:sqlite';
import { existsSync, lstatSync, copyFileSync, rmSync, realpathSync, openSync, closeSync, chmodSync } from 'node:fs';
import { constants } from 'node:fs';
import { resolve, dirname, basename } from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { insidePath } from './server.mjs';

// SQLite's online backup API includes committed WAL contents; copying only the
// live .sqlite file would not provide that guarantee.
export async function backupDatabase(sourcePath, outputPath) {
  const source = realpathSync(resolve(sourcePath));
  const requestedOutput = resolve(outputPath);
  const output = resolve(realpathSync(dirname(requestedOutput)), basename(requestedOutput));
  if (!lstatSync(source).isFile() || existsSync(output) || source === output) {
    throw new Error('Choose an existing database and a new backup filename. Existing backups are never overwritten.');
  }
  const project = realpathSync(fileURLToPath(new URL('../', import.meta.url)));
  if (insidePath(project, output)) throw new Error('Save private backups outside the RELEAF project.');
  const temp = `${output}.partial-${randomUUID()}`;
  const database = new DatabaseSync(source, { readOnly: true, allowExtension: false });
  try {
    const schema = database.prepare('PRAGMA user_version').get().user_version;
    if (schema !== 1 || !database.prepare("SELECT value FROM settings WHERE key='server_instance_id'").get()) {
      throw new Error('The source is not a supported RELEAF backend database.');
    }
    const privateFile = openSync(temp, 'wx', 0o600);
    closeSync(privateFile);
    await backup(database, temp);
    const check = new DatabaseSync(temp, { readOnly: true });
    try {
      if (check.prepare('PRAGMA integrity_check').get().integrity_check !== 'ok') throw new Error('Backup integrity verification failed.');
    } finally { check.close(); }
    copyFileSync(temp, output, constants.COPYFILE_EXCL);
    chmodSync(output, 0o600);
    return output;
  } finally {
    database.close(); rmSync(temp, { force: true });
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const argv = process.argv.slice(2);
    if (argv.length !== 4 || argv[0] !== '--database' || argv[2] !== '--output') {
      throw new Error('Usage: node backend/backup.mjs --database PATH --output NEW_BACKUP_PATH');
    }
    console.log(`PASS: Consistent SQLite backup created: ${await backupDatabase(argv[1], argv[3])}`);
  } catch (error) { console.error(`Backup stopped: ${error.message}`); process.exitCode = 1; }
}
