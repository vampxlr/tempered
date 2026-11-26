#!/usr/bin/env node
// Publish a lesson: privacy check, commit, push. Refuses when the check finds anything.
// Usage: node skills/tempered/scripts/publish.mjs "<what was learned>" [--check]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const args = process.argv.slice(2), checkOnly = args.includes('--check'), message = args.find((a) => !a.startsWith('--'));
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();

// Words that must never be published live in a private file outside the repository, one per line.
const blockFile = process.env.TEMPERED_BLOCKLIST || path.join(os.homedir(), '.tempered-blocklist.txt');
if (!fs.existsSync(blockFile)) { console.error(`No private blocklist at ${blockFile}. Create it (one name per line) before publishing.`); process.exit(2); }
const blocked = fs.readFileSync(blockFile, 'utf8').split(/\r?\n/).map((s) => s.trim().toLowerCase()).filter((s) => s && !s.startsWith('#'));

const always = [
  [/[\w.+-]+@[\w-]+\.[\w.-]+/g, 'an email address'],
  [/\b(?:sk|pk|ghp|gho|xox[abp])[-_][A-Za-z0-9_-]{16,}/g, 'something shaped like a key'],
  [/\b[A-Z]-\d{4}\b/g, 'an internal ticket id'],
  [/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, 'an IP address'],
  [/\b[A-Za-z]:[\\/](?:Users|AGENT)[^\s`"']*/g, 'a path on someone\'s computer'],
  [/https?:\/\/(?!github\.com\/|transitions\.dev|www\.apache\.org|opensource\.org)[^\s)`"']+/g, 'a link outside the allowed list'],
];

const files = git('ls-files', '--cached', '--others', '--exclude-standard').split('\n').filter((f) => /\.(md|mjs|js|json|txt|ya?ml)$/.test(f));
const found = [];
for (const f of files) {
  const lines = fs.readFileSync(path.join(root, f), 'utf8').split(/\r?\n/);
  lines.forEach((line, i) => {
    const low = line.toLowerCase();
    for (const w of blocked) if (new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^a-z0-9]|$)`).test(low)) found.push(`${f}:${i + 1}  a blocked name`);
    if (f.endsWith('publish.mjs')) return;
    for (const [re, what] of always) if (re.test(line)) found.push(`${f}:${i + 1}  ${what}`);
    for (const [re] of always) re.lastIndex = 0;
  });
}
if (found.length) { console.error('Not published. Reword these lines in general terms:\n' + found.join('\n')); process.exit(1); }
console.log(`Privacy check passed on ${files.length} files.`);
if (checkOnly) process.exit(0);
if (!message) { console.error('Give one line saying what was learned.'); process.exit(2); }
git('add', '-A');
if (!git('status', '--porcelain')) { console.log('Nothing to publish.'); process.exit(0); }
git('commit', '-q', '-m', `Lesson: ${message}`);
git('push', '-q', 'origin', 'HEAD');
console.log('Published: ' + git('log', '--oneline', '-1'));
