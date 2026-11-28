import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const broken = [];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (e.name.endsWith('.html')) {
      const html = fs.readFileSync(f, 'utf8');
      const matches = [...html.matchAll(/href="(\/[^"#?]*)/g)];
      for (const m of matches) {
        const p = decodeURIComponent(m[1]);
        if (p.startsWith('//')) continue;
        const target1 = path.join(dist, p);
        const target2 = path.join(dist, p, 'index.html');
        if (!fs.existsSync(target1) && !fs.existsSync(target2)) {
          broken.push({ from: path.relative(dist, f), to: p });
        }
      }
    }
  }
}

walk(dist);
console.log(`Checked all built HTML files. Broken internal links: ${broken.length}`);
if (broken.length > 0) {
  console.error(broken.slice(0, 20));
  process.exit(1);
}
