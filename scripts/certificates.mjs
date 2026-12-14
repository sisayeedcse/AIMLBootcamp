#!/usr/bin/env node
/**
 * Certificate registry tool for the AI/ML Bootcamp 2026.
 *
 *   node scripts/certificates.mjs generate   Create unique IDs for the roster (never overwrites existing IDs)
 *                                            and write the CSV used to make the certificates.
 *   node scripts/certificates.mjs sync       Scan public/certificates/ for files named <CERTIFICATE-ID>.(pdf|png|jpg|jpeg|webp)
 *                                            and attach them to the registry so /verify can offer them.
 *
 * Registry (source of truth for /verify): data/certificates.json  (read server-side only)
 * CSV for certificate design:            data/certificate-ids.csv  (contains private contact data - not public)
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const registryPath = path.join(root, 'data', 'certificates.json');
const csvPath = path.join(root, 'data', 'certificate-ids.csv');
const certDir = path.join(root, 'public', 'certificates');
const sheetPath = path.join(root, 'data', '.private-sheet.json'); // optional private source for contact columns

const ISSUE_DATE = '21 January 2027';
const ISSUE_DATE_ISO = '2027-01-21';
const PROGRAM = 'AI/ML Bootcamp 2026';
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // no 0/O/1/I

const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();

function randomId(taken) {
  for (;;) {
    let body = '';
    for (let i = 0; i < 8; i++) body += ALPHABET[crypto.randomInt(ALPHABET.length)];
    const id = `AIML26-${body.slice(0, 4)}-${body.slice(4)}`;
    if (!taken.has(id)) return id;
  }
}

function loadRoster() {
  const src = fs.readFileSync(path.join(root, 'config', 'participants.ts'), 'utf8');
  const re = /\{\s*id:\s*(\d+),\s*seat:\s*'(\d+)',\s*name:\s*'([^']+)'/g;
  const out = [];
  for (let m; (m = re.exec(src)); ) out.push({ seat: m[2], name: m[3] });
  return out;
}

const readRegistry = () =>
  fs.existsSync(registryPath) ? JSON.parse(fs.readFileSync(registryPath, 'utf8')) : null;
const writeRegistry = (r) => {
  fs.mkdirSync(path.dirname(registryPath), { recursive: true });
  fs.writeFileSync(registryPath, JSON.stringify(r, null, 2) + '\n');
};

const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;

function generate() {
  const roster = loadRoster();
  if (roster.length !== 48) throw new Error(`Expected 48 participants, found ${roster.length}`);
  const registry = readRegistry() ?? {
    program: PROGRAM,
    issueDate: ISSUE_DATE,
    issueDateISO: ISSUE_DATE_ISO,
    certificates: [],
  };
  const taken = new Set(registry.certificates.map((c) => c.id));
  const bySeat = new Map(registry.certificates.map((c) => [c.seat, c]));
  for (const p of roster) {
    if (bySeat.has(p.seat)) continue;
    const c = { id: randomId(taken), seat: p.seat, name: p.name, file: null };
    taken.add(c.id);
    registry.certificates.push(c);
  }
  registry.certificates.sort((a, b) => a.seat.localeCompare(b.seat));
  writeRegistry(registry);

  const sheet = fs.existsSync(sheetPath)
    ? JSON.parse(fs.readFileSync(sheetPath, 'utf8').replace(/^\uFEFF/, ''))
    : [];
  const byName = new Map(sheet.map((r) => [norm(r.name), r]));
  const rows = registry.certificates.map((c) => {
    const s = byName.get(norm(c.name)) ?? {};
    let phone = String(s.phone ?? '').replace(/^\+88/, '');
    if (/^1\d{9}$/.test(phone)) phone = '0' + phone;
    return [c.seat, c.name.toUpperCase(), c.id, registry.issueDate, s.studentId, s.batch, s.dept, s.email, phone];
  });
  const header = ['Seat', 'Name (as on certificate)', 'Certificate ID', 'Issue Date', 'Student ID', 'Batch', 'Department', 'Email', 'Phone'];
  const csv = '\uFEFF' + [header, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n') + '\r\n';
  fs.writeFileSync(csvPath, csv);
  console.log(`Registry: ${registry.certificates.length} certificates -> ${path.relative(root, registryPath)}`);
  console.log(`CSV: ${path.relative(root, csvPath)}`);
}

function sync() {
  const registry = readRegistry();
  if (!registry) throw new Error('Run "generate" first.');
  fs.mkdirSync(certDir, { recursive: true });
  const files = fs.readdirSync(certDir);
  let attached = 0;
  const missing = [];
  for (const c of registry.certificates) {
    const f = files.find((x) => path.parse(x).name.toUpperCase() === c.id && /\.(pdf|png|jpe?g|webp)$/i.test(x));
    c.file = f ?? null;
    f ? attached++ : missing.push(`${c.seat} ${c.name} (${c.id})`);
  }
  const ids = new Set(registry.certificates.map((c) => c.id));
  const stray = files.filter((x) => !ids.has(path.parse(x).name.toUpperCase()) && x !== '.gitkeep');
  writeRegistry(registry);
  console.log(`Attached ${attached}/${registry.certificates.length} certificate files.`);
  if (missing.length) console.log('Missing:\n  ' + missing.join('\n  '));
  if (stray.length) console.log('Unmatched files (name must be <CERTIFICATE-ID>.ext):\n  ' + stray.join('\n  '));
}

const cmd = process.argv[2];
if (cmd === 'generate') generate();
else if (cmd === 'sync') sync();
else console.log('Usage: node scripts/certificates.mjs <generate|sync>');

