/**
 * IndexNow Submission Script for https://kexueshangwang.blog/
 *
 * Usage:
 *   INDEXNOW_KEY=<your-key> node scripts/submit-indexnow.mjs
 *
 * Note: Before running in production:
 * 1. Generate a real IndexNow key and deploy https://kexueshangwang.blog/<key>.txt
 * 2. Only submit newly added, substantially updated, or deleted URLs (do not spam unchanged URLs).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const HOST = 'kexueshangwang.blog';
const KEY = process.env.INDEXNOW_KEY || '';
const DIST_DIR = path.join(process.cwd(), 'dist');
const CACHE_FILE = path.join(process.cwd(), '.indexnow-hashes.json');

if (!KEY) {
  console.log('INDEXNOW_KEY not set. Skipping live IndexNow submission (dry-run mode).');
  console.log('To submit in production: deploy public/<KEY>.txt and run INDEXNOW_KEY=<KEY> node scripts/submit-indexnow.mjs');
  process.exit(0);
}

if (!fs.existsSync(DIST_DIR)) {
  console.error('dist/ directory not found. Run npm run build first.');
  process.exit(1);
}

const prevHashes = fs.existsSync(CACHE_FILE) ? JSON.parse(fs.readFileSync(CACHE_FILE, 'utf-8')) : {};
const nextHashes = {};
const changedUrls = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name === 'index.html') {
      const rel = path.relative(DIST_DIR, path.dirname(full)).replace(/\\/g, '/');
      if (rel === 'search' || rel.startsWith('tags')) continue;
      const url = rel ? `https://${HOST}/${rel}/` : `https://${HOST}/`;
      const hash = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
      nextHashes[url] = hash;
      if (prevHashes[url] !== hash) {
        changedUrls.push(url);
      }
    }
  }
}

walk(DIST_DIR);

if (changedUrls.length === 0) {
  console.log('No changed URLs detected since last IndexNow submission.');
  process.exit(0);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: `https://${HOST}/${KEY}.txt`,
  urlList: changedUrls.slice(0, 10000),
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow response: HTTP ${res.status} (${changedUrls.length} URLs submitted)`);
if (res.ok) {
  fs.writeFileSync(CACHE_FILE, JSON.stringify(nextHashes, null, 2), 'utf-8');
} else {
  console.error(await res.text());
  process.exit(1);
}
